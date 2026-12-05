import React, { useState } from "react";
import TablesData from "../data/TablesData";
import Sidebar from "../components/Sidebar";
import "../styles/Tables.css";

import { QRCodeCanvas } from "qrcode.react";

import TableRestaurantIcon from "@mui/icons-material/TableRestaurant";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PeopleIcon from "@mui/icons-material/People";

function Tables() {

    const [tables, setTables] = useState(TablesData);
    const [search, setSearch] = useState("");
    const [selectedTable, setSelectedTable] = useState(null);

    const [nextId, setNextId] = useState(
        Math.max(0, ...TablesData.map(function (table) {
            return table.id;
        })) + 1
    );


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
                    currentOrder: newStatus === "Available"
                        ? null
                        : table.currentOrder
                };
            }

            return table;
        });

        setTables(updatedTables);
    }


    // FILTER TABLES

    const filteredTables = tables.filter(function (table) {

        return String(table.id).includes(search);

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

        return `${window.location.origin}/restaurant/roadster/${id}`;

    }


    // QR POPUP

    function openQR(id) {
        setSelectedTable(id);
    }

    function closeQR() {
        setSelectedTable(null);
    }


    // DOWNLOAD QR CODE

    function downloadQR() {

        const canvas = document.getElementById("table-qr-code");

        const image = canvas.toDataURL("image/png");

        const link = document.createElement("a");

        link.href = image;
        link.download = `table-${selectedTable}-qr.png`;

        link.click();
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

                <div className="qr-popup-overlay">

                    <div className="qr-popup">

                        <h2>Table #{selectedTable}</h2>

                        <p>Scan this QR code to access the menu.</p>

                        <div className="qr-image">

                            <QRCodeCanvas
                                id="table-qr-code"
                                value={getTableURL(selectedTable)}
                                size={256}
                                marginSize={4}
                            />

                        </div>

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

                            <button
                                className="qr-download-button"
                                onClick={downloadQR}
                            >
                                Download QR
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );
}

export default Tables;