import React from "react";
import Sidebar from "../components/Sidebar";
import "../styles/Overview.css";
import { useNavigate } from "react-router-dom";

import WalletIcon from '@mui/icons-material/Wallet';
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import LocalDiningIcon from '@mui/icons-material/LocalDining';
import LunchDiningIcon from '@mui/icons-material/LunchDining';

//for stats
import menuItems from "../data/menuItems";
import OrdersData from "../data/OrdersData";
import TablesData from "../data/TablesData";

function Overview() {

const totalItems = menuItems.length; //total menu items
const totalOrders = OrdersData.length; //tital orders
const totalTables = TablesData.length; //total tables (available & unavailable)

const activeTables = TablesData.filter(function (table) {
    return table.status === "Occupied";
}).length;

    return (
        <div className="overview-container">

            {/* Left side */}
            <Sidebar />

            {/* Right side */}
            <div className="overview-content">

                <div className="headers">
                    <h1>Welcome back, Roadtser.</h1>
                    <p>Here's what's happening at your restaurant today.</p>
                </div>

                <div className="overview-cards">

                    <div className="stat-card">
                        <h4>Today's Revenue:</h4>
                        <h2>$162</h2>
                        <WalletIcon />
                    </div>

                    <div className="stat-card">
                        <h4>Today's Orders:</h4>
                        <h2>{totalOrders}</h2>
                        <ReceiptLongIcon />
                    </div>

                    <div className="stat-card">
                        <h4>Active Tables:</h4>
                        <h2>{activeTables}/{totalItems}</h2>
                        <LocalDiningIcon />
                    </div>

                    <a href="/menu" className="stat-card">
                        <h4>Menu Items</h4>
                        <h2>{totalItems}</h2>
                        <LunchDiningIcon />
                    </a>

                </div>

            </div>
        </div>
    );
}

export default Overview;