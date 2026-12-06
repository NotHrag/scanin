import React from "react";
import { Link } from "react-router-dom";

import heroimage from "../assets/images/restaurant-indoors.jpg";
import howitworksimage from "../assets/images/table-full-of-food.jpg";

import StorefrontIcon from "@mui/icons-material/Storefront";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";

import "../styles/Home.css";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

function Home() {

    function scrollToFeatures(e) {
        e.preventDefault();
        document.getElementById("features").scrollIntoView({
            behavior: "smooth"
        });
    }

    return (
        <div className="home">

            <NavBar />

            {/* Hero section */}

            <section className="hero">

                {/* Left side */}

                <div className="hero-content">

                    <h1>
                        Less waiting.
                        <br />
                        More dining.
                    </h1>

                    <p>
                        Give your guests the freedom to scan,
                        order and enjoy — all from their table.
                    </p>

                    <div className="hero-buttons">

                        <Link to="/register" className="hero-button1">
                            Get started →
                        </Link>

                        <a href="#features"
                            className="hero-button2"
                            onClick={scrollToFeatures}>
                            Explore
                        </a>

                    </div>

                </div>

                {/* Right side */}

                <div className="hero-image">
                    <img src={heroimage} alt="Friends enjoying a meal" />
                </div>

            </section>

            {/* Features section */}

            <section id="features" className="features">

                <div className="features-heading">

                    <span>BUILT FOR HOSPITALITY</span>

                    <h2>
                        Everything you need.
                        <br />
                        Nothing you don't.
                    </h2>

                    <p>
                        Simplify your operations and elevate
                        the dining experience.
                    </p>

                </div>

                <div className="features-cards">

                    <div className="feature-card">

                        <div className="feature-icon">
                            <QrCodeScannerIcon />
                        </div>

                        <h3>Scan & order</h3>

                        <p>
                            Let guests browse your menu and
                            order directly from their table.
                        </p>

                    </div>

                    <div className="feature-card">

                        <div className="feature-icon">
                            <RestaurantMenuIcon />
                        </div>

                        <h3>Menu management</h3>

                        <p>
                            Update dishes, prices and availability
                            whenever you need to.
                        </p>

                    </div>

                    <div className="feature-card">

                        <div className="feature-icon">
                            <ReceiptLongIcon />
                        </div>

                        <h3>Order management</h3>

                        <p>
                            Receive and manage customer
                            orders in one place.
                        </p>

                    </div>

                </div>

            </section>

            {/* How it works section */}

            <section id="how-it-works" className="how-it-works">

                <div className="how-it-works-heading">

                    <h2>How It Works</h2>

                    <p>From setup to service in three simple steps.</p>

                </div>

                <div className="works-content">

                    {/* Left side - Image */}

                    <div className="works-image">
                        <img src={howitworksimage} alt="Customer using ScanIn" />
                    </div>

                    {/* Right side - List */}

                    <div className="works-list">

                        <div className="works-card">

                            <div className="works-icon">
                                <StorefrontIcon />
                            </div>

                            <div className="works-text">

                                <h3>Create your account</h3>

                                <p>
                                    Register your restaurant and
                                    set up your profile.
                                </p>

                                <p className="register-link">
                                    <Link to="/register">
                                        Sign up now!
                                    </Link>
                                </p>

                            </div>

                        </div>

                        <div className="works-card">

                            <div className="works-icon">
                                <RestaurantMenuIcon />
                            </div>

                            <div className="works-text">

                                <h3>Build your menu</h3>

                                <p>
                                    Add your dishes, categories,
                                    photographs and prices.
                                </p>

                            </div>

                        </div>

                        <div className="works-card">

                            <div className="works-icon">
                                <QrCodeScannerIcon />
                            </div>

                            <div className="works-text">

                                <h3>Scan & serve</h3>

                                <p>
                                    Place QR codes on your tables
                                    and start receiving orders.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* Contact Us section */}

            <section id="contact" className="contact">

                <div className="contact-heading">

                    <h2>Get in Touch.</h2>

                    <p>
                        Have a question about ScanIn?
                        We'd love to hear from you!
                    </p>

                    <span>hrag@scanin.com</span>

                </div>

                <form className="contact-form">

                    <input type="text" placeholder="Full name" />

                    <input type="email" placeholder="Email address" />

                    <input type="text" placeholder="Restaurant name" />

                    <textarea placeholder="How can we help?" />

                    <button type="submit">Send message →</button>

                </form>

            </section>

            {/* Footer */}

            <Footer />

        </div>
    );
}

export default Home;