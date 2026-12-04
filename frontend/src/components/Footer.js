
import React from "react";
import logo from "../assets/logos/logo-light.svg";
import "../styles/Footer.css";

function Footer() {
    return (

        <footer className="footer">

            <div className="footer-content">

                {/* Left side - Branding */}

                <div className="footer-brand">

                    <a href="/">
                    <img src={logo} alt="ScanIt logo" />
                    </a>

                    <p>Less waiting. More dining.</p>

                </div>

                {/* Right side - Links */}

                <div className="footer-links">

                    <a href="#features">Features</a>

                    <a href="#how-it-works">How It Works</a>

                    <a href="#contact">Contact</a>

                    <a href="/login">Login</a>

                    <a href="/register">Get started →</a>

                </div>

            </div>


        </footer>

    );
}

export default Footer;
