import React, { useState } from "react";
import menuItems from "../data/menuItems";
import Sidebar from "../components/Sidebar";
import "../styles/Menu.css";

import WalletIcon from "@mui/icons-material/Wallet";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import CategoryIcon from "@mui/icons-material/Category";

function Menu() {

    const [items, setItems] = useState(menuItems);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All items");
    const [showPopup, setShowPopup] = useState(false);


    // SEARCH

    function handleSearch(e) {
        setSearch(e.target.value);
    }


    // DELETE ITEM

    function handleDelete(id) {

        const updatedItems = items.filter(function (item) {
            return item.id !== id;
        });

        setItems(updatedItems);
    }


    // OPEN AND CLOSE POPUP

    function openPopup() {
        setShowPopup(true);
    }

    function closePopup() {
        setShowPopup(false);
    }


    // ADD ITEM

    function handleAddItem(e) {

        e.preventDefault();

        const formData = new FormData(e.target);

        const newItem = {
            id: Date.now(),
            name: formData.get("name").trim(),
            description: formData.get("description"),
            category: formData.get("category"),
            price: Number(formData.get("price")),
            image: URL.createObjectURL(formData.get("image"))
        };

        if (newItem.name === "") {
            return;
        }

        setItems([...items, newItem]);

        setSearch("");
        setCategory("All items");

        closePopup();
    }


    // FILTER ITEMS

    const filteredItems = items.filter(function (item) {

        const matchesSearch = item.name.toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory = category === "All items"
            || item.category === category;

        return matchesSearch && matchesCategory;
    });


    // STATISTICS

    const totalItems = items.length;

    const totalCategories = 4;

    let totalPrice = 0;

    items.forEach(function (item) {
        totalPrice = totalPrice + item.price;
    });

    const averagePrice = totalItems > 0
        ? totalPrice / totalItems
        : 0;


    return (

        <div className="menu-container menu-page">

            <Sidebar />

            <div className="menu-headers">

                {/* HEADER */}

                <div className="header-text">

                    <div>
                        <h1>Menu Management.</h1>
                        <p>Manage dishes, categories and prices.</p>
                    </div>

                    <button onClick={openPopup}>
                        + Add item
                    </button>

                </div>


                {/* STATISTICS */}

                <div className="overview-cards">

                    <div className="cards">
                        <h4>Total Items</h4>
                        <h2>{totalItems}</h2>
                        <RestaurantMenuIcon />
                    </div>

                    <div className="cards">
                        <h4>Categories</h4>
                        <h2>{totalCategories}</h2>
                        <CategoryIcon />
                    </div>

                    <div className="cards">
                        <h4>Average Price</h4>
                        <h2>${averagePrice.toFixed(2)}</h2>
                        <WalletIcon />
                    </div>

                </div>


                {/* SEARCH */}

                <input
                    type="search"
                    placeholder="Search Item"
                    className="search-bar"
                    value={search}
                    onChange={handleSearch}
                />


                {/* CATEGORIES */}

                <div className="categories">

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

                <div className="menu-items">

                    {filteredItems.map(function (item) {

                        return (

                            <div className="menu-item" key={item.id}>

                                <img
                                    src={item.image}
                                    alt={item.name}
                                />

                                <div className="item-info">
                                    <h3>{item.name}</h3>
                                    <p>{item.description}</p>
                                </div>

                                <div className="menu-item-price">
                                    <h4>${item.price.toFixed(2)}</h4>
                                </div>

                                <div className="menu-item-buttons">

                                    <button
                                        className="delete-button"
                                        onClick={function () {
                                            handleDelete(item.id);
                                        }}>
                                        Delete
                                    </button>

                                </div>

                            </div>

                        );
                    })}

                    {filteredItems.length === 0 && (
                        <p className="no-items">No items found.</p>
                    )}

                </div>

            </div>


            {/* ADD ITEM POPUP */}

            {showPopup && (

                <div className="menu-popup-overlay">

                    <form
                        className="menu-popup"
                        onSubmit={handleAddItem}
                    >

                        <h2>Add menu item.</h2>

                        <p>Add a new dish to your restaurant's menu.</p>

                        <label>Item Image</label>

                        <input
                            type="file"
                            name="image"
                            accept="image/*"
                            required
                        />

                        <label>Item Name</label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter item name"
                            required
                        />

                        <label>Description</label>

                        <textarea
                            name="description"
                            placeholder="Enter item description"
                            required
                        />

                        <label>Category</label>

                        <select name="category">
                            <option>Burgers</option>
                            <option>Starters</option>
                            <option>Salads</option>
                            <option>Drinks</option>
                        </select>

                        <label>Price ($)</label>

                        <input
                            type="number"
                            name="price"
                            placeholder="0.00"
                            min="0"
                            step="0.01"
                            required
                        />

                        <div className="menu-popup-buttons">

                            <button
                                type="button"
                                className="menu-cancel-button"
                                onClick={closePopup}>
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="menu-save-button">
                                Add item
                            </button>

                        </div>

                    </form>

                </div>

            )}

        </div>

    );
}

export default Menu;