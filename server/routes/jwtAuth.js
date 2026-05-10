const router = require("express").Router();
const pool = require("../db");
const bcrypt = require("bcrypt");
const jwtGenerator = require("../utils/jwtGenerator");


// REGISTER

router.post("/register", async(req, res) => {

    try {

        const { name, email, password } = req.body;

        // check user exists

        const user = await pool.query(
            "SELECT * FROM users WHERE user_email = $1",
            [email]
        );

        if(user.rows.length !== 0){
            return res.status(401).json("User already exists");
        }

        // bcrypt password

        const saltRound = 10;
        const salt = await bcrypt.genSalt(saltRound);

        const bcryptPassword = await bcrypt.hash(password, salt);

        // insert user

        const newUser = await pool.query(
            "INSERT INTO users (user_name, user_email, user_password) VALUES($1,$2,$3) RETURNING *",
            [name, email, bcryptPassword]
        );

        // generate token

        const token = jwtGenerator(newUser.rows[0].user_id);

        res.json({ token });

    } catch(err){
        console.error(err.message);
    }

});



// LOGIN

router.post("/login", async(req, res) => {

    try {

        const { email, password } = req.body;

        const user = await pool.query(
            "SELECT * FROM users WHERE user_email = $1",
            [email]
        );

        if(user.rows.length === 0){
            return res.status(401).json("Password or Email incorrect");
        }

        // compare password

        const validPassword = await bcrypt.compare(
            password,
            user.rows[0].user_password
        );

        if(!validPassword){
            return res.status(401).json("Password or Email incorrect");
        }

        // jwt token

        const token = jwtGenerator(user.rows[0].user_id);

        res.json({ token });

    } catch(err){
        console.error(err.message);
    }

});

module.exports = router;