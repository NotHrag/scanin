import React, { useState } from "react";
import { Link } from "react-router-dom";
import menuItems from "../data/menuItems";
import "../styles/CustomerMenu.css";

import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import AddIcon from "@mui/icons-material/Add";

function CustomerMenu({ restaurantId, tableId, cart, setCart }) { //get data from app.js

    const [category, setCategory] = useState("All items"); //so we know what category we're on


    // FILTER MENU ITEMS DEPENDING ON CAT CHOSEN

    const filteredItems = menuItems.filter(function (item) {

        return category === "All items"
            || item.category === category;

    });


    // ADD TO CART

    function handleAdd(item) {

    const existingItem = cart.filter(function (product) {
        return product.id === item.id;
    });

    if (existingItem.length>0) { //since filter() returns array, if the array exists then it shouldnt be 0. so it means theres an item

        const updatedCart = cart.map(function (product) {

            if (product.id === item.id) {
                return { ...product, quantity: product.quantity + 1 };
            }

            return product;
        });

        setCart(updatedCart);

    } else {
        setCart([...cart, { ...item, quantity: 1 }]);
    }
}

    // TOTAL QUANTITY AND PRICE

    let totalQuantity = 0;
    let totalPrice = 0;

    cart.forEach(function (item) {

        totalQuantity = totalQuantity + item.quantity;
        totalPrice = totalPrice + item.price * item.quantity;

    });


    return (

        <div className="customer-menu">

            {/* HEADER */}

            <div className="customer-menu-header">

                <h1>{restaurantId}.</h1>
                <p>Table #{tableId}</p>

            </div>


            {/* MENU CONTENT */}

            <div className="customer-menu-content">

                <h2>Our menu.</h2>
                <p>Choose your favorites and place your order.</p>


                {/* CATEGORIES */}

                <div className="customer-categories">

                    <button
                        className={category === "All items" ? "active" : ""}
                        onClick={function () {
                            setCategory("All items");
                        }}>
                        All items
                    </button>

                    <button
                        className={category === "Burgers" ? "active" : ""}
                        onClick={function () {
                            setCategory("Burgers");
                        }}>
                        Burgers
                    </button>

                    <button
                        className={category === "Starters" ? "active" : ""}
                        onClick={function () {
                            setCategory("Starters");
                        }}>
                        Starters
                    </button>

                    <button
                        className={category === "Salads" ? "active" : ""}
                        onClick={function () {
                            setCategory("Salads");
                        }}>
                        Salads
                    </button>

                    <button
                        className={category === "Drinks" ? "active" : ""}
                        onClick={function () {
                            setCategory("Drinks");
                        }}>
                        Drinks
                    </button>

                </div>


                {/* MENU ITEMS */}

                <div className="customer-menu-items">

                    {filteredItems.map(function (item) {

                        return (

                            <div className="customer-menu-item" key={item.id}>

                                {item.image && (
                                    <img src={item.image} alt={item.name} />
                                )}

                                <div className="customer-item-info">

                                    <h3>{item.name}</h3>
                                    <p>{item.description}</p>

                                    <div className="customer-item-bottom">

                                        <h4>${item.price.toFixed(2)}</h4>

                                        <button onClick={function () {
                                            handleAdd(item);
                                        }}>
                                            <AddIcon />
                                            Add
                                        </button>

                                    </div>

                                </div>

                            </div>

                        );
                    })}

                </div>

            </div>


            {/* CART BUTTON */}

            <div className="customer-cart-footer">

                <Link
                    to={"/restaurant/" + restaurantId + "/" + tableId + "/cart"}
                    className="customer-view-cart"
                >

                    <ShoppingBagIcon />

                    <span>View cart ({totalQuantity})</span>

                    <h4>${totalPrice.toFixed(2)}</h4>

                </Link>

            </div>

        </div>

    );
}

export default CustomerMenu;