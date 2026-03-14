import React from "react";
import { Link } from "react-router-dom";
import "./head.css"

function Header(){
    return(
        <div className='header'>
          <div className='first-section'>
             <h1>Sujith</h1>
             <div className="links">
                <Link to="/">Home</Link>
                <Link to="/Products">Products</Link>
                <Link to="/About">About</Link>
                <Link to="/Contact">Contact</Link>
              </div>
          </div>
  
          <div className='second-section'>
            <button type='button'>Login</button>
            <button type='button'>SignUp</button>
          </div>
      </div>
    );
}

export default Header