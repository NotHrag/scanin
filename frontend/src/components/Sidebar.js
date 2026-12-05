import React from "react";
import logo from "../assets/logos/logo-lime.svg";

import DashboardIcon from "@mui/icons-material/Dashboard";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";

import "../styles/Sidebar.css";

function Sidebar() {
    return (
        <div className="sidebar-container">

            <img src={logo} alt="ScanIt" className="sidebar-logo" />

            {/* Navigation links */}

            <div className="sidebar-links">

                <span>WORKSPACE</span>

                <a href="/overview">
                    <DashboardIcon />
                    Overview
                </a>

                <a href="/overview/menu">
                    <RestaurantMenuIcon />
                    Menu
                </a>

                <a href="/overview/orders">
                    <ReceiptLongIcon />
                    Orders
                </a>

                <a href="/overview/tables">
                    <QrCodeScannerIcon />
                    Tables & QR
                </a>

                <a href="/overview/settings">
                    <SettingsIcon />
                    Settings
                </a>

            </div>

            {/* Logout */}

            <div className="sidebar-logout">

                <a href="/">
                    <LogoutIcon />
                    Log out
                </a>

            </div>

        </div>
    );
}

export default Sidebar;