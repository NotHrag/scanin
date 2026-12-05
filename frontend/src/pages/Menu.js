import React from "react";
import Sidebar from "../components/Sidebar";
import "../styles/Overview.css";
import "../styles/Menu.css";

import cheeseburger from "../assets/images/menu/cheeseburger.jpg";
import loadedfries from "../assets/images/menu/loadedfries.jpg";


import WalletIcon from '@mui/icons-material/Wallet';


function Menu() {
    return (
        <div className="menu-container">

            {/* Left side */}
            <Sidebar />

            {/* Right side */}
            <div className="menu-headers">

                <div className="header-text">
                    <h1>Menu Management.</h1>
                    <p>Manage dishes, categories and prices.</p>
                </div>

                <div className="overview-cards">

                    <div className="cards">
                        <h4>Today's Revenue:</h4>
                        <h2>$462</h2>
                        <WalletIcon />
                    </div>

                    <div className="cards">
                        <h4>Today's Revenue:</h4>
                        <h2>$462</h2>
                        <WalletIcon />
                    </div>

                    <div className="cards">
                        <h4>Today's Revenue:</h4>
                        <h2>$462</h2>
                        <WalletIcon />
                    </div>

                </div>


                <input type="search" placeholder="Search Item" className="search-bar" />


                <div className="categories">
                    <button className="active">All items</button>
                    <button>Burgers</button>
                    <button>Starters</button>
                    <button>Salads</button>
                    <button>Drinks</button>
                </div>


                <div className="menu-items">

                    <div className="menu-item">

                        <img src={cheeseburger} alt="Cheeseburger" />

                        <div className="item-info">
                            <h3>Cheeseburger</h3>
                            <p>Includes cheese, lettuce, and tomato</p>
                        </div>

                        <div className="menu-item-price">
                            <h4>$12.00</h4>
                            <p>Available</p>
                        </div>

                        <div className="menu-item-buttons">
                            <button>Edit</button>
                            <button>Delete</button>
                        </div>
                    </div>

                    <div className="menu-item">
                        <img src={loadedfries} alt="Loaded Fries" />

                        <div className="item-info">
                            <h3>Loaded Fries</h3>
                            <p>Includes seasoned fries with cheese and bacon</p>
                        </div>

                        <div className="menu-item-price">
                            <h4>$12.00</h4>
                            <p>Available</p>
                        </div>

                        <div className="menu-item-buttons">
                            <button>Edit</button>
                            <button>Delete</button>
                        </div>

                    </div>

                </div>


            </div>


        </div>


    )
}

export default Menu;