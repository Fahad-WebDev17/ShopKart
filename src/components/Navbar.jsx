
import React, { useContext } from 'react';
import logo from '../assets/images/logo.png';
import searchIcons from '../assets/icons/search-icon.svg';
import profile from '../assets/icons/profile.svg';
import cartIcons from '../assets/icons/cart-icon.svg';
import '../pages/Navbar.css';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {ShopKartContext} from '../context/ShopKartContext';

function Navbar() {

  const { cart, userName } = useContext(ShopKartContext);
  const navigate = useNavigate();

  const cartCount = cart.reduce(
    (total, item) => 
      total + item.quantity,  
    0  
  );  

  
            
  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container-fluid">
          <span className="new-badge">NEW</span>
          Free Shipping On Orders Above ₹499 | Easy 7-Day Returns
        </div>
      </div>

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">

          {/* Logo */}
          <Link to="/">
            <img
              src={logo}
              alt="ShopKart"
              className="shopkart-logo"
            />
          </Link>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#shopKartNavbar"
            aria-controls="shopKartNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navigation */}
          <div className="collapse navbar-collapse" id="shopKartNavbar">

            <ul className="navbar-nav main-nav">

              <li className="nav-item">
                <NavLink className="nav-link" to="/">
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/products">
                  Products
                </NavLink>
              </li>

              <li className="nav-item">
                <a
                  className="nav-link"
                  href="#trending"
                  onClick={(e) => {
                    e.preventDefault();

                    if (window.location.pathname === "/") {
                      document.getElementById("trending")?.scrollIntoView({ behavior: "smooth" });
                    } else {
                      navigate("/");

                      setTimeout(() => {
                        document.getElementById("trending")?.scrollIntoView({ behavior: "smooth" });
                      }, 100);
                    }
                  }}
                >
                  Trending 🔥
                </a>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/about">
                  About
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/contact">
                  Contact
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/cart">
                  Cart
                </NavLink>
              </li>

            </ul>

            {/* Search Box */}
            <div className="search-box">

              <input
                type="text"
                placeholder="Search for products..."
              />

              <button className="search-btn" type="button">
                <img src={searchIcons} alt="Search" />
              </button>

            </div>

            {/* Wishlist and Cart */}
            <div className="nav-actions">

              {/* Cart Icon */}
              <Link to="/cart" className="cart-wrapper">

                <img src={cartIcons} alt="Cart" className="nav-icon" />
                <span className="cart-count"> {cartCount} </span>

              </Link>

              {/* Account / Greeting */}
              {userName ? (

                <span className="user-greeting">

                  <img
                    src={profile}
                    alt="Profile"
                    className="greeting-profile-icon"
                  />

                  Hello, {userName}

                </span>

              ) : (

                <div className="dropdown account-dropdown">

                  <button
                    className="account-btn"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    aria-label="My Account"
                  >
                    <img src={profile} alt="" className="profile-icon" />
                  </button>

                  <ul className="dropdown-menu account-menu">

                    <li>
                      <Link className="dropdown-item" to="/login"> Login </Link>
                    </li>

                    <li>
                      <Link className="dropdown-item" to="/register"> Register </Link>
                    </li>

                  </ul>

                </div>

              )}

            </div>

          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
