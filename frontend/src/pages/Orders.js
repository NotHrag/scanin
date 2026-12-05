import React, { useState } from "react";
import Ordersdata from "../data/OrdersData";
import Sidebar from "../components/Sidebar";
import "../styles/Orders.css";

import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

function Orders() {

    const [orders, setOrders] = useState(Ordersdata);

    function handleDelete(id) {

        const updatedOrders = orders.filter(function (order) {
            return order.id !== id;
        });

        setOrders(updatedOrders);
    }

    return (
        <div className="menu-container">

            <Sidebar />

            <div className="menu-headers">

                <div className="header-text">
                    <h1>Orders.</h1>
                    <p>Manage your restaurant's orders.</p>
                </div>

                {/* Statistics */}

                <div className="overview-cards">

                    <div className="cards">
                        <h4>Total Orders</h4>
                        <h2>24</h2>
                        <ReceiptLongIcon />
                    </div>


                    <div className="cards">
                        <h4>Preparing</h4>
                        <h2>5</h2>
                        <RestaurantIcon />
                    </div>

                    <div className="cards">
                        <h4>Completed</h4>
                        <h2>16</h2>
                        <CheckCircleIcon />
                    </div>

                </div>

                {/* Search */}

                <input
                    type="search"
                    placeholder="Search by order ID or table number"
                    className="search-bar"
                />

                {/* Filters */}

                <div className="categories">
                    <button className="active">All Orders</button>
                    <button>Preparing</button>
                    <button>Completed</button>
                </div>

                {/* Orders Table */}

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

                            {orders.map(function (order) {
                                return (

                                    <tr key={order.id}>

                                        <td>#{order.id}</td>
                                        <td>{order.table}</td>
                                        <td>{order.items}</td>
                                        <td>${order.total.toFixed(2)}</td>
                                        <td>{order.status}</td>
                                        <td>{order.time}</td>

                                        <td>
                                            <button onClick={function () {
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