import { useState } from "react";
import axios from "axios";

function Register() {

    const [inputs, setInputs] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    const { name, email, password } = inputs;  // Extract values from inputs.

    const onChange = e => {
        setInputs({...inputs, [e.target.name]: e.target.value});
    };

    // ...inputs   -> Copies old data.
    // [e.target.name] -> Dynamic key name.
    // e.target.value -> Current typed value.

    const onSubmitForm = async(e) => {

        e.preventDefault();

        try {

            const body = { name, email, password }; // Creates object to send to backend.

            const response = await axios.post(
                "http://localhost:5000/auth/register",  // Sends POST request to backend.
                body  // Data sent to server
            );

            console.log(response.data);
            setMessage("Successfully Registered");

        } catch(err){
            console.error(err.message);
            
            setMessage("failed");
        }
    };

    return (
        <div>
            <h1>Register</h1>

            <form onSubmit={onSubmitForm}>

                <input
                    type="text"
                    name="name"// Input name, Used in:->[e.target.name]
                    placeholder="name"
                    value={name} // Controlled component.
                    onChange={onChange} // Runs function whenever user types.
                    required
                />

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

                <button>Register</button>

            </form>
            <p>{message}</p>
        </div>
    );
}

export default Register;