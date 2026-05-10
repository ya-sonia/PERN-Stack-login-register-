const jwt = require("jsonwebtoken");

module.exports = async(req, res, next) => {

    try {

        // Get token from header
        const jwtToken = req.header("token");

        // If token not exists
        if(!jwtToken){
            return res.status(403).json("Not Authorized");
        }

        // Verify token
        const payload = jwt.verify(jwtToken, process.env.JWT_SECRET);

        // Store user info in request
        req.user = payload.user;

        next();

    } catch(err){

        console.error(err.message);

        return res.status(403).json("Not Authorized");
    }
};