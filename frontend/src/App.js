import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Overview from "./pages/Overview";
import Menu from "./pages/Menu";
import Orders from "./pages/Orders";
import Tables from "./pages/Tables";
import CustomerMenu from "./pages/CustomerMenu";
import CustomerCart from "./pages/CustomerCart";

function App() {

    const [cart, setCart] = useState([]);

    return (
        <div className="App">
            <BrowserRouter>

                <Routes>
                    <Route path="/" element={<Home />} />  {/* default page is Home */} 
                    <Route path="/login" element={<Login />} />  {/* login page */}
                    <Route path="/register" element={<Register />} />
                    <Route path="/overview" element={<Overview />} />
                    <Route path="/menu" element={<Menu />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/tables" element={<Tables />} />

                    <Route
    path="/restaurant/:restaurantId/:tableId"
    element={
        <CustomerMenu
            cart={cart}
            setCart={setCart}
        />
    }
/>

<Route
    path="/restaurant/:restaurantId/:tableId/cart"
    element={
        <CustomerCart
            cart={cart}
            setCart={setCart}
        />
    }
/>
                </Routes>

            </BrowserRouter>
        </div>
    );
}

export default App;