import { useState } from "react";
import axios from "axios";

function Login() {

    const [inputs, setInputs] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    const { email, password } = inputs;

    const onChange = e => {
        setInputs({...inputs, [e.target.name]: e.target.value});
    };

    const onSubmitForm = async(e) => {

        e.preventDefault();

        try {

            const body = { email, password };

            const response = await axios.post(
                "http://localhost:5000/auth/login",
                body
            );

            console.log(response.data);
            setMessage("Login Successful");

        } catch(err){
            console.error(err.message);
            setMessage("Invalid Email or Password");
        }
    };

    return (
        <div>
            <h1>Login</h1>

            <form onSubmit={onSubmitForm}>

                <input
                    type="email"
                    name="email"
                    placeholder="email"
                    value={email}
                    onChange={onChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="password"
                    value={password}
                    onChange={onChange}
                    required
                />

                <button>Login</button>

            </form>
             <p>{message}</p>
        </div>
    );
}

export default Login;