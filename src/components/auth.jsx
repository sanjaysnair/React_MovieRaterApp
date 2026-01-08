import React, { useContext, useEffect } from "react";
import API from "../services/api-service";
// import { TokenContext } from "../main.jsx";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";

export default function Auth() {

    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [isLoginView, setIsLoginView] = React.useState(true);
    
    // Access the token and setToken function from context
    // const { token, setToken } = useContext(TokenContext);
    const [token, setToken] = useCookies(['authToken']);
    const navigate = useNavigate();
    useEffect(() => {
        if (token.authToken) {
            console.log("User is logged in with token:", token.authToken);
            navigate("/");
        }
    }, [token]);

    const loginUser = async (username, password) => {
        const loginResponse = await API.login(username, password);
        
        if (loginResponse) {
            // setToken(loginResponse.token);
            setToken('authToken', loginResponse.token);
            return { success: true };
        } else {
            return { success: false };
        }
    }

    const registerUser = async (username, password) => {
        const registerResponse = await API.register(username, password);
        
        if (registerResponse) {
            // setToken(registerResponse.token);
            setToken('authToken', registerResponse.token);
            return { success: true };
        } else {
            return { success: false };
        }
    }

    return (
        <div className="App">
            <header className="App-header">
                {isLoginView ? (<h2 className="text-left text-4xl font-serif mb-4">Login</h2>) : (<h2 className="text-left text-4xl font-serif mb-4">Register</h2>)}
            </header>
            
            <div className="text-left">
                <label className="block mb-2">
                    Username:
                    <input id="username" name="username" type="text" className="border ml-2 p-1" value={username} onChange={(evt) => setUsername(evt.target.value)} />
                </label>
                <label className="block mb-4">
                    Password:
                    <input id="password" name="password" type="password" className="border ml-2 p-1" value={password} onChange={(evt) => setPassword(evt.target.value)} />
                </label>
                <button 
                className="bg-blue-800 text-white px-4 py-2 rounded" 
                onClick={isLoginView ? () => loginUser(username, password) : () => registerUser(username, password)}
                >Login</button>
            </div>
            {isLoginView ? (<p onClick={() => setIsLoginView(!isLoginView)}>You don't have an account, register here</p>) : (<p onClick={() => setIsLoginView(!isLoginView)}>You already have an account, login here</p>)}
        </div>
    );
}