import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/cart-context.jsx";
import { findProductInCart } from "../utils/findProductInCart.js";
import "../styles/ProductCard.css";

export const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { cart, cartDispatch } = useCart();
  const [isFav, setIsFav] = useState(false);

  const originalPrice = Math.round(product.price * 1.56);
  const discountPercent = Math.round(
    ((originalPrice - product.price) / originalPrice) * 100
  );

  const isProductInCart = findProductInCart(cart, product.id);

  const onCartClick = () => {
    if (!isProductInCart) {
      cartDispatch({ type: "ADD_TO_CART", payload: { product } });
    } else {
      navigate("/cart");
    }
  };

  return (
    <div className="product-card">

      {/* Image Area */}
      <div className="product-card__img-wrap">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="product-card__img"
        />

        {/* Favourite Button */}
        <button
          className={`product-card__fav ${isFav ? "product-card__fav--active" : ""}`}
          onClick={() => setIsFav((prev) => !prev)}
          title="Add to Favourites"
        >
          {isFav ? "♥" : "♡"}
        </button>
      </div>

      {/* Details */}
      <div className="product-card__body">

        <h3 className="product-card__title">{product.title}</h3>

        <p className="product-card__brand">
          from - {product.category?.name ?? "delights"}
        </p>

        {/* Price Row */}
        <div className="product-card__price-row">
          <span className="product-card__price">
            Price - {product.price} $
          </span>
          <span className="product-card__original">
            {originalPrice} $
          </span>
          <span className="product-card__discount">
            Discount : {discountPercent}%
          </span>
        </div>

        {/* Add to Cart */}
        <button
          className={`product-card__cart-btn ${isProductInCart ? "product-card__cart-btn--added" : ""}`}
          onClick={onCartClick}
        >
          {isProductInCart ? "Go to Cart →" : "Add to Cart"}
        </button>

      </div>
    </div>
  );
};