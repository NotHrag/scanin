import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Overview from "./pages/Overview";

function App() {
    return (
        <div className="App">
            <BrowserRouter>

                <Routes>
                    <Route path="/" element={<Home />} />  {/* default page is Home */} 
                    <Route path="/login" element={<Login />} />  {/* login page */}
                    <Route path="/register" element={<Register />} />
                    <Route path="/overview" element={<Overview />} />
                </Routes>

            </BrowserRouter>
        </div>
    );
}

export default App;