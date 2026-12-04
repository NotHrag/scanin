import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import NavBar from "./components/NavBar";
import Home from "./pages/Home";

function App() {
    return (
        <div className="App">
            <BrowserRouter>

                <NavBar />  {/* displays navbar on every page*/} 

                <Routes>
                    <Route path="/" element={<Home />} />  {/* default page is Home */} 
                </Routes>

            </BrowserRouter>
        </div>
    );
}

export default App;