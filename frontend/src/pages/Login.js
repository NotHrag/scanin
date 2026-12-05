import React from "react";
import logo from "../assets/logos/logo-lime.svg";
import "../styles/Login.css";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    function handleLogin(e) {
        e.preventDefault();
        navigate("/Overview");  // Redirect to Overview page after login    
    }


    return (
        <div className="login-container">

            {/* Left side - Branding */}

            <div className="login-brand">
                <a href="/">  {/*sends back to home*/} 
                <img src={logo} alt="ScanIt" className="login-logo" />
                </a>
                
                <div className="login-header">
                    <h1>
                        Better service
                        <br />
                        starts here.
                    </h1>

                    <p>
                        Everything your restaurant needs,
                        in one place.
                    </p>
                </div>

                <p className="login-slogan">
                    Less waiting. More dining.
                </p>

            </div>

            {/* Right side - Login form */}

            <div className="login-content">

                <div className="login-form-heading">
                    <h2>Welcome back.</h2>
                    <p>Log in to manage your restaurant.</p>
                </div>

                <form className="login-form" onSubmit={handleLogin}>

    <label>Email address</label>
    <input type="email" placeholder="Enter your email" />

    <label>Password</label>
    <input type="password" placeholder="Enter your password" />

    <button type="submit">Log in →</button>

                </form>

                <p className="signup-link">
                    Don't have an account? <a href="/register">Sign up</a>
                </p>

            </div>

        </div>
    );
}

export default Login;