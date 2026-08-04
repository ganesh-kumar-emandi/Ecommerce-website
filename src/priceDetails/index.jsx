import { useCart } from "../../context/cart-context.jsx";
import { getTotalCartAmount } from "../../utils/getTotalCartAmount.js";

export const PriceDetails = () => {
    const { cart } = useCart();

    const totalAmount = getTotalCartAmount(cart);
    const deliveryCharge = 49;
    const finalAmount = totalAmount + deliveryCharge;

    return (
        <div className="w-[300px] price-details-container d-flex direction-column gap">
            <h3 className="text-lg font-bold">Price Details</h3>

            <div className="flex justify-between">
                <p>Price ({cart.length}) items</p>
                <p>₹ {totalAmount}</p>
            </div>

            <div className="flex justify-between">
                <p>Delivery Charge</p>
                <p>₹ {deliveryCharge}</p>
            </div>

            <hr />

            <div className="flex justify-between font-bold">
                <p>Total Amount</p>
                <p>₹ {finalAmount}</p>
            </div>

            <div>
                <button className="button btn-primary">
                    Place Order
                </button>
            </div>
        </div>
    );
};