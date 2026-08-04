import { useNavigate } from "react-router-dom";
import { useCart } from "../context/cart-context.jsx";
import { findProductInCart } from "../utils/findProductInCart.js";

export const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { cart, cartDispatch } = useCart();

  const originalPrice = Math.round(product.price * 1.3);

  const isProductInCart = findProductInCart(cart, product.id);

  const onCartClick = () => {
    if (!isProductInCart) {
      cartDispatch({
        type: "ADD_TO_CART",
        payload: { product },
      });
    } else {
      navigate("/cart");
    }
  };

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2">

      {/* Image */}
      <div className="relative overflow-hidden">

        <img
          src={product.images?.[0]}
          alt={product.title}
          className="w-full h-56 object-cover group-hover:scale-105 transition duration-300"
        />

        {/* Category */}
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
          {product.category?.name}
        </span>

        {/* Wishlist */}
        <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-red-100 transition">
          <span className="material-symbols-outlined text-red-500">
            favorite
          </span>
        </button>

      </div>

      {/* Details */}
      <div className="p-4 flex flex-col">

        <h2 className="text-lg font-semibold line-clamp-1">
          {product.title}
        </h2>

        <p className="text-gray-500 text-sm mt-2 line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-3">

          <div className="flex text-yellow-400">
            ★★★★☆
          </div>

          <span className="text-gray-500 text-sm">
            (4.5)
          </span>

        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-3">

          <span className="text-2xl font-bold text-green-600">
            ₹{product.price}
          </span>

          <span className="text-gray-400 line-through">
            ₹{originalPrice}
          </span>

          <span className="text-green-600 font-semibold text-sm">
            30% OFF
          </span>

        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-5">

          <button className="flex justify-center items-center w-12 h-12 rounded-xl border border-red-400 text-red-500 hover:bg-red-500 hover:text-white transition">
            <span className="material-symbols-outlined">
              favorite
            </span>
          </button>

          <button
            onClick={onCartClick}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 flex items-center justify-center gap-2 transition"
          >
            <span className="material-symbols-outlined">
              {isProductInCart ? "check_circle" : "shopping_cart"}
            </span>

            {isProductInCart ? "Go To Cart" : "Add To Cart"}
          </button>

        </div>

      </div>

    </div>
  );
};