import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/cart-context.jsx";
import { useLogin } from "../context/login-context.jsx";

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
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">

        {/* Logo */}
        <h1
          onClick={() => navigate("/")}
          className="text-3xl font-bold text-blue-600 cursor-pointer"
        >
          ShopIt
        </h1>

        {/* Search */}
        <div className="flex-1 mx-10 hidden md:block">
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full rounded-full border border-gray-300 px-5 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6">

          {/* Wishlist */}
          <button
            onClick={() => navigate("/wishlist")}
            className="relative"
          >
            <span className="material-symbols-outlined text-3xl hover:text-red-500">
              favorite
            </span>
          </button>

          {/* Cart */}
          <button
            onClick={() => navigate("/cart")}
            className="relative"
          >
            <span className="material-symbols-outlined text-3xl hover:text-blue-600">
              shopping_cart
            </span>

            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs h-5 w-5 rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>

          {/* Account */}
          <div className="relative">
            <button
              onClick={() =>
                setIsAccountDropdownOpen(!isAccountDropDownOpen)
              }
            >
              <span className="material-symbols-outlined text-3xl hover:text-blue-600">
                account_circle
              </span>
            </button>

            {isAccountDropDownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border">
                <button
                  onClick={onLoginClick}
                  className="block w-full text-left px-4 py-3 hover:bg-gray-100"
                >
                  {token ? "Logout" : "Login"}
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;