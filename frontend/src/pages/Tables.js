import React, { useState } from "react";
import TablesData from "../data/TablesData";
import Sidebar from "../components/Sidebar";
import "../styles/Tables.css";

import TableRestaurantIcon from "@mui/icons-material/TableRestaurant";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PeopleIcon from "@mui/icons-material/People";

function Tables() {

    const [tables, setTables] = useState(TablesData);
    const [search, setSearch] = useState("");
    const [selectedTable, setSelectedTable] = useState(null);

const [nextId, setNextId] = useState(TablesData.length + 1); //to increment table IDs

    // SEARCH

    function handleSearch(e) {
        setSearch(e.target.value);
    }


    // ADD TABLE

    function handleAddTable() {

        const newTable = {
            id: nextId,
            status: "Available",
            currentOrder: null
        };

        setTables([...tables, newTable]);
        setNextId(nextId + 1);
        setSearch("");
    }


    // DELETE TABLE

    function handleDelete(id) {

        const updatedTables = tables.filter(function (table) {
            return table.id !== id;
        });

        setTables(updatedTables);
    }


    // CHANGE TABLE STATUS

    function handleStatus(id, newStatus) {

        const updatedTables = tables.map(function (table) {

            if (table.id === id) {
                return {
                    ...table,
                    status: newStatus,
                    currentOrder: newStatus === "Available" ? null: table.currentOrder
                };
            }

            return table;
        });

        setTables(updatedTables);
    }

    // FILTER TABLES

    const filteredTables = tables.filter(function (table) {
        return String(table.id).includes(search); //include doenst work on strings so we convert id to string
    });

    // STATISTICS

    const totalTables = tables.length;

    const availableTables = tables.filter(function (table) {
        return table.status === "Available";
    }).length;

    const occupiedTables = tables.filter(function (table) {
        return table.status === "Occupied";
    }).length;


    // QR CODE URL
function getTableURL(id) {
    return "http://localhost:3000/restaurant/roadster/" + id; //link of restaurant + id which we increment
}

    // QR POPUP

    function openQR(id) {
        setSelectedTable(id);
    }

    function closeQR() {
        setSelectedTable(null);
    }


    return (

        <div className="table-container">

            <Sidebar />

            <div className="table-headers">

                {/* HEADER */}

                <div className="table-header-text">

                    <div>
                        <h1>Tables & QR Codes.</h1>
                        <p>Manage your restaurant's tables and QR codes.</p>
                    </div>

                    <button onClick={handleAddTable}>
                        + Add table
                    </button>

                </div>


                {/* STATISTICS */}

                <div className="table-overview-cards">

                    <div className="table-stat-card">
                        <h4>Total Tables</h4>
                        <h2>{totalTables}</h2>
                        <TableRestaurantIcon />
                    </div>

                    <div className="table-stat-card">
                        <h4>Available</h4>
                        <h2>{availableTables}</h2>
                        <CheckCircleIcon />
                    </div>

                    <div className="table-stat-card">
                        <h4>Occupied</h4>
                        <h2>{occupiedTables}</h2>
                        <PeopleIcon />
                    </div>

                </div>


                {/* SEARCH */}

                <input
                    type="search"
                    placeholder="Search by table number"
                    className="table-search-bar"
                    value={search}
                    onChange={handleSearch}
                />


                {/* TABLES LIST */}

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

                            {filteredTables.map(function (table) {

                                return (

                                    <tr key={table.id}>
                                        <td>#{table.id}</td>
                                        <td>
                                            <select
                                                className="table-status"
                                                value={table.status}
                                                onChange={function (e) {
                                                    handleStatus(
                                                        table.id,
                                                        e.target.value
                                                    );
                                                }}
                                            >
                                                <option>Available</option>
                                                <option>Occupied</option>
                                            </select>

                                        </td>

                                        <td>
                                            {table.currentOrder
                                                ? "#" + table.currentOrder
                                                : "—"}
                                        </td>

                                        <td>

                                            <button onClick={function () {
                                                openQR(table.id);
                                            }}>
                                                QR Code
                                            </button>

                                        </td>
                                        <td>

                                            <button
                                                className="delete-button"
                                                onClick={function () {
                                                    handleDelete(table.id);
                                                }}
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                );
                            })}

                        </tbody>

                    </table>

                    {filteredTables.length === 0 && (
                        <p className="no-tables">
                            No tables found.
                        </p>
                    )}

                </div>

            </div>


            {/* QR CODE POPUP */}

            {selectedTable !== null && (
                <div className="qr-popup-overlay"> {/* dark background */}
                    <div className="qr-popup"> {/* actual popup */}

                        <h2>Table #{selectedTable}</h2>
                        <p>Copy and convert URL to QR Code</p>


                        <p className="qr-url">
                            {getTableURL(selectedTable)}
                        </p>

                        <div className="qr-popup-buttons">

                            <button
                                className="qr-close-button"
                                onClick={closeQR}
                            >
                                Close
                            </button>


                        </div>

                    </div>

                </div>

            )}

        </div>

    );
}

export default Tables;