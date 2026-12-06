import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../styles/CustomerCart.css";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

function CustomerCart({ cart, setCart }) {

    const { restaurantId, tableId } = useParams();

    const [submitted, setSubmitted] = useState(false);


    // CHANGE QUANTITY

    function handleQuantity(id, amount) {

        const updatedCart = cart.map(function (item) {

            if (item.id === id) {
                return {
                    ...item,
                    quantity: item.quantity + amount
                };
            }

            return item;
        });

        const remainingItems = updatedCart.filter(function (item) {
            return item.quantity > 0;
        });

        setCart(remainingItems);
    }


    // REMOVE ITEM

    function handleDelete(id) {

        const updatedCart = cart.filter(function (item) {
            return item.id !== id;
        });

        setCart(updatedCart);
    }


    // CALCULATE TOTAL

    let totalPrice = 0;

    cart.forEach(function (item) {
        totalPrice += item.price * item.quantity;
    });


    // SUBMIT ORDER

    function handleSubmit() {

        if (cart.length === 0) {
            return;
        }

        setSubmitted(true);
        setCart([]);
    }


    return (

        <div className="customer-cart-page">

            {/* HEADER */}

            <div className="customer-cart-header">

                <h1>Your cart.</h1>
                <p>Table #{tableId}</p>

            </div>


            <div className="customer-cart-content">

                <Link
                    to={`/restaurant/${restaurantId}/${tableId}`}
                    className="customer-back-link"
                >
                    <ArrowBackIcon />
                    Back to menu
                </Link>


                {submitted ? (

                    <div className="customer-order-success">

                        <CheckCircleIcon />

                        <h2>Order submitted!</h2>

                        <p>Your order has been placed.</p>

                        <Link to={`/restaurant/${restaurantId}/${tableId}`}>
                            Back to menu
                        </Link>

                    </div>

                ) : (

                    <>

                        {/* CART ITEMS */}

                        <div className="customer-cart-items">

                            {cart.map(function (item) {

                                return (

                                    <div className="customer-cart-item" key={item.id}>

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                        />

                                        <div className="customer-cart-item-info">

                                            <h3>{item.name}</h3>

                                            <h4>
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </h4>

                                            <div className="customer-quantity">

                                                <button onClick={function () {
                                                    handleQuantity(item.id, -1);
                                                }}>
                                                    -
                                                </button>

                                                <span>{item.quantity}</span>

                                                <button onClick={function () {
                                                    handleQuantity(item.id, 1);
                                                }}>
                                                    +
                                                </button>

                                                <button
                                                    className="customer-remove-button"
                                                    onClick={function () {
                                                        handleDelete(item.id);
                                                    }}
                                                >
                                                    Remove
                                                </button>

                                            </div>

                                        </div>

                                    </div>

                                );
                            })}

                        </div>


                        {cart.length === 0 && (
                            <p className="customer-empty-cart">
                                Your cart is empty.
                            </p>
                        )}


                        {/* TOTAL */}

                        <div className="customer-cart-total">

                            <h2>Total</h2>
                            <h2>${totalPrice.toFixed(2)}</h2>

                        </div>


                        {/* SUBMIT BUTTON */}

                        <button
                            className="customer-submit-button"
                            onClick={handleSubmit}
                            disabled={cart.length === 0}
                        >
                            Submit order
                        </button>

                    </>

                )}

            </div>

        </div>

    );
}

export default CustomerCart;