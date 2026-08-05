import React from "react";
import { Navbar } from "../../components/Navbar.jsx";
import { useCart } from "../../context/cart-context.jsx";
import { HorizontalProductCart } from "../../HorizontalCart/index.jsx";
import {priceDetails} from "../../priceDetails/index.jsx";

export const Cart = () => {
  const { cart } = useCart();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-100 py-8 px-4">
        <h1 className="text-3xl font-bold text-center mb-8">
          My Cart ({cart.length})
        </h1>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20">
            <span className="material-symbols-outlined text-8xl text-gray-400">
              shopping_cart
            </span>

            <h2 className="text-2xl font-semibold mt-4">
              Your Cart is Empty
            </h2>

            <p className="text-gray-500 mt-2">
              Looks like you haven't added anything yet.
            </p>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
            {/* Cart Products */}
            <div className="flex-1 space-y-5">
              {cart.map((product) => (
                <HorizontalProductCart
                  key={product.id}
                  product={product}
                />
              ))}
            </div>

            {/* Price Details */}
            <div className="w-full lg:w-96">
              <PriceDetails />
            </div>
          </div>
        )}
      </main>
    </>
  );
};

export default Cart;