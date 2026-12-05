import React from "react";
import Sidebar from "../components/Sidebar";
import "../styles/Tables.css";

import TableRestaurantIcon from "@mui/icons-material/TableRestaurant";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PeopleIcon from "@mui/icons-material/People";

function Tables() {
    return (
        <div className="table-container">

            <Sidebar />

            <div className="table-headers">

                <div className="table-header-text">

                    <div>
                        <h1>Tables & QR Codes.</h1>
                        <p>Manage your restaurant's tables and QR codes.</p>
                    </div>

                    <button>+ Add table</button>

                </div>

                {/* Statistics */}

                <div className="table-overview-cards">

                    <div className="table-stat-card">
                        <h4>Total Tables</h4>
                        <h2>24</h2>
                        <TableRestaurantIcon />
                    </div>

                    <div className="table-stat-card">
                        <h4>Tables Available</h4>
                        <h2>19</h2>
                        <CheckCircleIcon />
                    </div>

                    <div className="table-stat-card">
                        <h4>Tables Occupied</h4>
                        <h2>5</h2>
                        <PeopleIcon />
                    </div>

                </div>

                {/* Search */}

                <input
                    type="search"
                    placeholder="Search by table ID or table number"
                    className="table-search-bar"
                />

                {/* Tables */}

                <div className="tables-list">

                    <table className="tables-table">

                        <thead>
                            <tr>
                                <th>Table ID</th>
                                <th>Status</th>
                                <th>Current Order ID</th>
                                <th>QR Code</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>#1</td>
                                <td>Available</td>
                                <td>#205</td>
                                <td><button>QR Code</button></td>
                                <td><button className="delete-button">Delete</button></td>
                            </tr>

                            <tr>
                                <td>#2</td>
                                <td>Occupied</td>
                                <td>#204</td>
                                <td><button>QR Code</button></td>
                                <td><button className="delete-button">Delete</button></td>
                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default Tables;