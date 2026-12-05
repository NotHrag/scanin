import React from "react";
import Sidebar from "../components/Sidebar";
import "../styles/Overview.css";

import WalletIcon from '@mui/icons-material/Wallet';
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import LocalDiningIcon from '@mui/icons-material/LocalDining';
import LunchDiningIcon from '@mui/icons-material/LunchDining';

function Overview() {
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
                        <h2>$462</h2>
                        <WalletIcon />
                    </div>

                    <div className="stat-card">
                        <h4>Today's Orders:</h4>
                        <h2>24</h2>
                        <ReceiptLongIcon />
                    </div>

                    <div className="stat-card">
                        <h4>Active Tables:</h4>
                        <h2>8/12</h2>
                        <LocalDiningIcon />
                    </div>

                    <div className="stat-card">
                        <h4>Menu Items</h4>
                        <h2>32</h2>
                        <LunchDiningIcon />
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Overview;