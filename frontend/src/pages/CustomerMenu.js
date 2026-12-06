import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import menuItems from "../data/menuItems";
import "../styles/CustomerMenu.css";

import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import AddIcon from "@mui/icons-material/Add";

function CustomerMenu({ cart, setCart }) {

    const { restaurantId, tableId } = useParams();

    const [category, setCategory] = useState("All items");


    // FILTER MENU ITEMS

    const filteredItems = menuItems.filter(function (item) {

        return category === "All items"
            || item.category === category;

    });


    // ADD TO CART

    function handleAdd(item) {

        const existingItem = cart.find(function (product) {
            return product.id === item.id;
        });

        if (existingItem) {

            const updatedCart = cart.map(function (product) {

                if (product.id === item.id) {
                    return {
                        ...product,
                        quantity: product.quantity + 1
                    };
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
        totalQuantity += item.quantity;
        totalPrice += item.price * item.quantity;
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

                    {["All items", "Burgers", "Starters", "Salads", "Drinks"].map(function (name) {

                        return (

                            <button
                                key={name}
                                className={category === name ? "active" : ""}
                                onClick={function () {
                                    setCategory(name);
                                }}
                            >
                                {name}
                            </button>

                        );
                    })}

                </div>


                {/* MENU ITEMS */}

                <div className="customer-menu-items">

                    {filteredItems.map(function (item) {

                        return (

                            <div className="customer-menu-item" key={item.id}>

                                <img
                                    src={item.image}
                                    alt={item.name}
                                />

                                <div className="customer-item-info">

                                    <h3>{item.name}</h3>
                                    <p>{item.description}</p>

                                    <div className="customer-item-bottom">

                                        <h4>${item.price.toFixed(2)}</h4>

                                        <button
                                            onClick={function () {
                                                handleAdd(item);
                                            }}
                                        >
                                            <AddIcon />
                                            Add
                                        </button>

                                    </div>

                                </div>

                            </div>

                        );
                    })}

                </div>

                {filteredItems.length === 0 && (
                    <p>No items in this category.</p>
                )}

            </div>


            {/* CART BUTTON */}

            <div className="customer-cart-footer">

                <Link
                    to={`/restaurant/${restaurantId}/${tableId}/cart`}
                    className="customer-view-cart"
                >

                    <ShoppingBagIcon />

                    <span>View cart ({totalQuantity})</span>

                    <strong>${totalPrice.toFixed(2)}</strong>

                </Link>

            </div>

        </div>

    );
}

export default CustomerMenu;