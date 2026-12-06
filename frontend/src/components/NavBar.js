import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logos/logo-dark.svg";
import "../styles/NavBar.css";

function NavBar() {

    function scrollToSection(id) {
        document.getElementById(id).scrollIntoView({
            behavior: "smooth"
        });
    }

    return (
        <nav className="navbar">

            {/* Logo */}

            <Link to="/">
                <img src={logo} alt="ScanIt" className="navbar-logo" />
            </Link>

            {/* Navigation links */}

            <div className="nav-links">

                <a onClick={() => scrollToSection("features")}>
                    Features
                </a>

                <a onClick={() => scrollToSection("how-it-works")}>
                    How it works
                </a>

                <a onClick={() => scrollToSection("contact")}>
                    Contact
                </a>

            </div>

            {/* Authentication buttons */}

            <div className="nav-buttons">

                <Link to="/login">Log in</Link>

                <Link to="/register" className="get-started">
                    Get started
                </Link>

            </div>

        </nav>
    );
}

export default NavBar;