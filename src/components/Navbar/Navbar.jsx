import React, { useContext, useState } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";
import { StoreContext } from "../../store/StoreContext";

const Navbar = ({setShowLogin}) => {
  const [menuOpen, setMenuOpen] = useState("Home");
 const {getTotalCartAmount}= useContext(StoreContext);

  return (
    <div className="navbar">
      
      <Link to="/"> <h1 className="logo">FoodCourt</h1></Link>
      

      <ul className="navbar-manu">
        <Link to="/"
          onClick={() => setMenuOpen("Home")}
          className={menuOpen === "Home" ? "active" : ""}
        >
          Home
        </Link>

        <a href="#explore-menu"
          onClick={() => setMenuOpen("Menu")}
          className={menuOpen === "Menu" ? "active" : ""}
        >
          Menu
        </a>

        <a href="#app-download"
          onClick={() => setMenuOpen("Mobile-app")}
          className={menuOpen === "Mobile-app" ? "active" : ""}
        >
          Mobile-app
        </a>
        <a href=""
          onClick={() => setMenuOpen("Contact Us")}
          className={menuOpen === "Contact Us" ? "active" : ""}
        >
          Contact Us
        </a>
        <a href="#footer"
          onClick={() => setMenuOpen("About Us")}
          className={menuOpen === "About Us" ? "active" : ""}
        >
          About Us
        </a>
      </ul>

      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
          <Link to="/cart">
          <img src={assets.basket_icon} alt="" />
          </Link>
          
          <div className={getTotalCartAmount() === 0?"":"dot"}></div>
        </div>
        <button onClick={() => setShowLogin(true)}>Sign In</button>
      </div>
    </div>
  );
};

export default Navbar;
