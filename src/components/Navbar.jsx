import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/cart-context.jsx";
import { useLogin } from "../context/login-context.jsx";
import "../styles/Navbar.css";

export const Navbar = () => {
  const navigate = useNavigate();

  const { cart } = useCart();
  const { token, loginDispatch } = useLogin();

  const [isAccountDropDownOpen, setIsAccountDropdownOpen] = useState(false);

  const onLoginClick = () => {
    if (token) {
      loginDispatch({ type: "LOGOUT" });
      localStorage.removeItem("token");
      navigate("/");
    } else {
      navigate("/auth/login");
    }

    setIsAccountDropdownOpen(false);
  };

  return (
    <header className="navbar-header">
      <nav className="navbar">

        {/* Logo */}
        <div
          className="navbar-logo"
          onClick={() => navigate("/")}
        >
          ShopIt
        </div>

        {/* Navigation Links */}
        <ul className="navbar-links">
          <li>
            <button
              className="navbar-link"
              onClick={() => navigate("/")}
            >
              All
            </button>
          </li>

          <li>
            <button className="navbar-link">
              Electronics
            </button>
          </li>

          <li>
            <button className="navbar-link">
              Clothes
            </button>
          </li>

          <li>
            <button className="navbar-link">
              Furniture
            </button>
          </li>
        </ul>

        {/* Right Section */}
        <div className="navbar-actions">

          {/* Wishlist */}
          <button
            onClick={() => navigate("/wishlist")}
            className="navbar-action-btn"
          >
            <span className="material-symbols-outlined">
              favorite
            </span>
          </button>

          {/* Cart */}
          <button
            onClick={() => navigate("/cart")}
            className="navbar-action-btn"
          >
            <span className="material-symbols-outlined">
              shopping_cart
            </span>

            {cart.length > 0 && (
              <span className="cart-badge">
                {cart.length}
              </span>
            )}
          </button>

          {/* Account */}
          <div className="account-menu">
            <button
              className="navbar-action-btn"
              onClick={() =>
                setIsAccountDropdownOpen(!isAccountDropDownOpen)
              }
            >
              <span className="material-symbols-outlined">
                account_circle
              </span>
            </button>

            {isAccountDropDownOpen && (
              <div className="account-dropdown">
                <button
                  onClick={onLoginClick}
                  className="dropdown-item"
                >
                  {token ? "Logout" : "Login"}
                </button>
              </div>
            )}
          </div>

        </div>

      </nav>
    </header>
  );
};

export default Navbar;