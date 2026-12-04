import React from "react";
import logo from "../assets/logos/logo-dark.svg";
import "../styles/NavBar.css";

function NavBar() {
    return (
        <nav className="navbar">

            {/* Logo */}
            
            <a href="/">  {/*sends back to home*/} 
                <img src={logo} alt="ScanIn" className="navbar-logo" />
            </a>

            {/* Navigation links */}
<div className="nav-links">
    <a href="#features">Features</a>
    <a href="#how-it-works">How it works</a>
    <a href="#contact">Contact</a>
</div>

            {/* Authentication buttons */}
            <div className="nav-buttons">
                <a href="/login">Log in</a>
                <a href="/register" className="get-started">
                    Get started
                </a>
            </div>

        </nav>
    );
}

export default NavBar;