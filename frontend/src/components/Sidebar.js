import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logos/logo-lime.svg";

import DashboardIcon from "@mui/icons-material/Dashboard";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import LogoutIcon from "@mui/icons-material/Logout";

import "../styles/Sidebar.css";

function Sidebar() {
    return (
        <div className="sidebar-container">

            <img src={logo} alt="ScanIt" className="sidebar-logo" />

            {/* Navigation links */}

            <div className="sidebar-links">

                <span>WORKSPACE</span>

                <Link to="/overview">
                    <DashboardIcon />
                    Overview
                </Link>

                <Link to="/menu">
                    <RestaurantMenuIcon />
                    Menu
                </Link>

                <Link to="/orders">
                    <ReceiptLongIcon />
                    Orders
                </Link>

                <Link to="/tables">
                    <QrCodeScannerIcon />
                    Tables & QR
                </Link>

            </div>

            {/* Logout */}

            <div className="sidebar-logout">

                <Link to="/">
                    <LogoutIcon />
                    Log out
                </Link>

            </div>

        </div>
    );
}

export default Sidebar;