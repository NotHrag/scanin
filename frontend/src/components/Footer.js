import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logos/logo-light.svg";
import "../styles/Footer.css";

function Footer() {

    function scrollToSection(e, id) {
        e.preventDefault();
        document.getElementById(id).scrollIntoView({
            behavior: "smooth"
        });
    }

    return (

        <footer className="footer">

            <div className="footer-content">

                {/* Left side - Branding */}

                <div className="footer-brand">

                    <Link to="/">
                        <img src={logo} alt="ScanIt logo" />
                    </Link>

                    <p>Less waiting. More dining.</p>

                </div>

                {/* Right side - Links */}

                <div className="footer-links">

                    <a href="#features" onClick={function(e) {
                        scrollToSection(e, "features");
                    }}>
                        Features
                    </a>

                    <a href="#how-it-works" onClick={function(e) {
                        scrollToSection(e, "how-it-works");
                    }}>
                        How It Works
                    </a>

                    <a href="#contact" onClick={function(e) {
                        scrollToSection(e, "contact");
                    }}>
                        Contact
                    </a>

                    <Link to="/login">Login</Link>

                    <Link to="/register">Get started →</Link>

                </div>

            </div>

        </footer>

    );
}

export default Footer;