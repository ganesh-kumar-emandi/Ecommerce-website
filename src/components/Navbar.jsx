import { useNavigate } from "react-router-dom";
import { useCart } from "../context/cart-context.jsx";

export const Navbar = () => {
  const navigate = useNavigate();
  const { cart } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto h-16 px-6 flex items-center">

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
            <span className="material-symbols-outlined text-3xl hover:text-red-500 transition">
              favorite
            </span>
          </button>

          {/* Cart */}
          <button
            onClick={() => navigate("/cart")}
            className="relative"
          >
            <span className="material-symbols-outlined text-3xl hover:text-blue-600 transition">
              shopping_cart
            </span>

            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs h-5 w-5 rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>

          {/* Profile */}
          <button
            onClick={() => navigate("/account")}
          >
            <span className="material-symbols-outlined text-3xl hover:text-blue-600 transition">
              account_circle
            </span>
          </button>

        </div>

      </div>
    </header>
  );
};

export default Navbar;