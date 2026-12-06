import React, { useState } from "react";
import Ordersdata from "../data/OrdersData";
import Sidebar from "../components/Sidebar";
import "../styles/Orders.css";

import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

function Orders() {

    //usestates
    const [category, setCategory] = useState("All Orders");
    const [orders, setOrders] = useState(Ordersdata);
    const [search, setSearch] = useState("");

    //STATS


    // SEARCH

    function handleSearch(e) {
        setSearch(e.target.value);
    }


    // DELETE ORDER

    function handleDelete(id) {

        const updatedOrders = orders.filter(function (order) {
            return order.id !== id;
        });

        setOrders(updatedOrders);
    }


    // CHANGE ORDER STATUS

    function handleStatus(id, newStatus) {

        const updatedOrders = orders.map(function (order) {

            if (order.id === id) {
                return {
                    ...order,
                    status: newStatus
                };
            }

            return order;
        });

        setOrders(updatedOrders);
    }


    // FILTER ORDERS

    const filteredItems = orders.filter(function (order) {

        const matchesSearch =
            String(order.id).includes(search) ||
            String(order.table).includes(search);

        const matchesCategory = category === "All Orders"
            || order.status === category;

        return matchesSearch && matchesCategory;
    });


    //STATS

    const totalOrders = orders.length;

    const preparingOrders = orders.filter(function (order) {
        return order.status === "Preparing";
    }).length;

    const completedOrders = orders.filter(function (order) {
        return order.status === "Completed";
    }).length;


    return (

        <div className="menu-container menu-page">

            <Sidebar />

            <div className="menu-headers">

                {/* HEADER */}

                <div className="header-text">

                    <div>
                        <h1>Orders.</h1>
                        <p>Manage your restaurant's orders.</p>
                    </div>

                </div>


                {/* STATISTICS */}

                <div className="overview-cards">

                    <div className="cards">
                        <h4>Total Orders</h4>
                        <h2>{totalOrders}</h2>
                        <ReceiptLongIcon />
                    </div>

                    <div className="cards">
                        <h4>Preparing</h4>
                        <h2>{preparingOrders}</h2>
                        <RestaurantIcon />
                    </div>

                    <div className="cards">
                        <h4>Completed</h4>
                        <h2>{completedOrders}</h2>
                        <CheckCircleIcon />
                    </div>

                </div>


                {/* SEARCH */}

                <input
                    type="search"
                    placeholder="Search by order ID or table number"
                    className="search-bar"
                    value={search}
                    onChange={handleSearch}
                />


                {/* FILTERS */}

                <div className="categories">

                    <button
                        className={category === "All Orders" ? "active" : ""}
                        onClick={function () {
                            setCategory("All Orders");
                        }}>
                        All Orders
                    </button>

                    <button
                        className={category === "Preparing" ? "active" : ""}
                        onClick={function () {
                            setCategory("Preparing");
                        }}>
                        Preparing
                    </button>

                    <button
                        className={category === "Completed" ? "active" : ""}
                        onClick={function () {
                            setCategory("Completed");
                        }}>
                        Completed
                    </button>

                </div>


                {/* ORDERS TABLE */}

                <div className="orders-list">

                    <table className="orders-table">

                        <thead>

                            <tr>
                                <th>Order ID</th>
                                <th>Table</th>
                                <th>Items</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Time</th>
                                <th>Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {filteredItems.map(function (order) {

                                return (

                                    <tr key={order.id}>

                                        <td>#{order.id}</td>
                                        <td>{order.table}</td>
                                        <td>{order.items}</td>
                                        <td>${order.total.toFixed(2)}</td>

                                        <td>

                                            <select
                                                className="order-status"
                                                value={order.status}
                                                onChange={function (e) {
                                                    handleStatus(order.id, e.target.value);
                                                }}
                                            >
                                                <option>Preparing</option>
                                                <option>Completed</option>
                                            </select>

                                        </td>

                                        <td>{order.time}</td>

                                        <td>

                                            <button
                                                className="delete-button"
                                                onClick={function () {
                                                    handleDelete(order.id);
                                                }}>
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                );
                            })}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );
}

export default Orders;