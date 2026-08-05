import React from "react";
import { useCart } from "../context/cart-context.jsx";
import { getTotalCartAmount } from "../utils/getTotalCartAmount.js";

export const PriceDetails = () => {
  const { cart } = useCart();

  const totalAmount = getTotalCartAmount(cart);
  const deliveryCharge = cart.length > 0 ? 49 : 0;
  const totalItems = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );
  const finalAmount = totalAmount + deliveryCharge;

  return (
    <div className="w-full max-w-sm bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold border-b pb-3">
        PRICE DETAILS
      </h2>

      <div className="flex justify-between mt-4">
        <span>
          Price ({totalItems} {totalItems === 1 ? "item" : "items"})
        </span>
        <span>₹{totalAmount}</span>
      </div>

      <div className="flex justify-between mt-3">
        <span>Delivery Charges</span>
        <span className="text-green-600">
          {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
        </span>
      </div>

      <hr className="my-4" />

      <div className="flex justify-between text-lg font-bold">
        <span>Total Amount</span>
        <span>₹{finalAmount}</span>
      </div>

      <button
        className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
      >
        Place Order
      </button>
    </div>
  );
};

export default PriceDetails;