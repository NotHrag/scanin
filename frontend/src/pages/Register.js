import React from "react";
import logo from "../assets/logos/logo-dark.svg";
import "../styles/Register.css";
import { useNavigate } from "react-router-dom";

function Register() {

        const navigate = useNavigate();

        function handleLogin(e) {
        e.preventDefault();
        navigate("/Login");  // Redirect to Login page after registering    
    }


    return (

        <div className="register-container">

            {/* Left side - Branding */}

            <div className="register-brand">

                <a href="/">  {/*sends back to home*/} 
                <img src={logo} alt="ScanIt" className="register-logo" />
                </a>

                <div className="register-header">
                    <h1>
                        Your Restaurant
                        <br />
                        Reimagined.
                    </h1>

                    <p>
                        A smarter dining experience starts with a simple scan.
                    </p>
                </div>

                <p className="register-slogan">
                    Less waiting. More dining.
                </p>

            </div>

            {/* Right side - Register form */}

            <div className="register-content">

                <div className="register-form-heading">
                    <h2>Create an account.</h2>
                    <p>Get started with your free account.</p>
                </div>

                <form className="register-form" onSubmit={handleLogin}>
                    <label>Enter Full Name</label>
                    <input type="text" placeholder="Enter your full name" />

                    <label>Enter Restaurant Name</label>
                    <input type="text" placeholder="Enter your restaurant name" />

                    <label>Email address</label>
                    <input type="email" placeholder="Enter your email" />

                    <label>Password</label>
                    <input type="password" placeholder="Enter your password" />

                    <label>Confirm Password</label>
                    <input type="password" placeholder="Confirm your password" />

                    <button type="submit">Create account →</button>

                </form>

                <p className="login-link">
                    Have an account? <a href="/login">Log in</a>
                </p>

            </div>

        </div>
    );
}

export default Register;