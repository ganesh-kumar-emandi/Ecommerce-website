import React from "react";
import { useCart } from "../context/cart-context.jsx";

export const HorizontalProductCart = ({ product }) => {
  const { cartDispatch } = useCart();

  const onRemoveClick = (product) => {
    cartDispatch({
      type: "REMOVE_FROM_CART",
      payload: { id: product.id },
    });
  };

  const onWishlistClick = (product) => {
    cartDispatch({
      type: "ADD_TO_WISHLIST",
      payload: { product },
    });

    cartDispatch({
      type: "REMOVE_FROM_CART",
      payload: { id: product.id },
    });
  };

  return (
    <div className="card-horizontal d-flex shadow">
      <div className="card-hori-image-container relative">
        <img
          className="card-image"
          src={product.image}
          alt={product.title}
        />
        <small className="c-badge bg-primary absolute left-0">
          Trending
        </small>
      </div>

      <div className="card-details d-flex direction-column">
        <div className="card-title">{product.title}</div>

        <div className="card-description">
          <p className="card-des">{product.description}</p>

          <p className="card-price">
            ₹{product.price}

            <span className="price-strike-through padding-all-8">
              ₹{product.originalPrice}
            </span>

            <span className="discount padding-all-8">
              (30% OFF)
            </span>
          </p>
        </div>

        <div className="quantity-container d-flex gap">
          <p className="q-title">Quantity:</p>

          <div className="count-container d-flex align-center gap">
            <button className="count">-</button>

            <span className="count-value">
              {product.quantity || 1}
            </span>

            <button className="count">+</button>
          </div>
        </div>

        <div className="cta-btn d-flex gap">
          <button
            onClick={() => onRemoveClick(product)}
            className="button hori-btn btn-primary btn-icon d-flex align-center justify-center gap cursor btn-margin"
          >
            Remove from Cart
          </button>

          <button
            onClick={() => onWishlistClick(product)}
            className="button hori-btn btn-outline-primary btn-icon d-flex align-center justify-center gap cursor btn-margin"
          >
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};