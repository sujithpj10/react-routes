import React from "react";
import About from "./Pages/About";
import Home from "./Pages/Home";
import Product from "./Pages/Product"
import Contact from "./Pages/Contact";
import {Route, Routes} from "react-router-dom";

function Routing(){
    return(
        <>
            <Routes>
                <Route path="/" Component={Home}> </Route>
                <Route path="/Products" Component={Product}></Route>
                <Route path="/About" Component={About}></Route>
                <Route path="/Contact" Component={Contact}></Route>
            </Routes>
        </>
    );
}

export default Routing