import React, { useState } from "react";
//import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Overview from "./pages/Overview";
import Menu from "./pages/Menu";
import Orders from "./pages/Orders";
import Tables from "./pages/Tables";

import CustomerMenu from "./pages/CustomerMenu";
import CustomerCart from "./pages/CustomerCart";

import TablesData from "./data/TablesData";

import "./App.css";

function App() {

    const [cart, setCart] = useState([]); {/*since app.js is a parent of both customerCart & customerMenu*/}


    return (

        <HashRouter>

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/overview" element={<Overview />} />

                <Route path="/menu" element={<Menu />} />

                <Route path="/orders" element={<Orders />} />

                <Route path="/tables" element={<Tables />} />



                {/*customer MENU routes*/}

                {TablesData.map(function (table) {

                    return (

                        <Route
                            key={table.id}
                            path={"/restaurant/roadster/" + table.id}
                            element={
                                <CustomerMenu
                                    restaurantId="roadster"
                                    tableId={table.id}
                                    cart={cart}
                                    setCart={setCart}
                                />
                            }
                        />

                    );
                })}


                {/*customer CART routes*/}

                {TablesData.map(function (table) {

                    return (

                        <Route
                            key={table.id}
                            path={"/restaurant/roadster/" + table.id + "/cart"}
                            element={
                                <CustomerCart
                                    restaurantId="roadster"
                                    tableId={table.id}
                                    cart={cart}
                                    setCart={setCart}
                                />
                            }
                        />

                    );
                })}

            </Routes>

        </HashRouter>

    );
}

export default App;