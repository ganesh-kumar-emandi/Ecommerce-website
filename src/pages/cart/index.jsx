import{Navbar} from "../..components/Navbar.jsx";
import { HorizontalProductCart } from "../../HorizontalCart/index.jsx";
import { PriceDetails } from "../../components/PriceDetails.jsx";
import { useCart } from "../../context/cart-context.jsx";

export const Cart = () => {
    const { cart } = useCart();

    return (
        <>
            <Navbar />

            <main className="flex flex-col items-center gap-8 p-8">
                <h2 className="text-2xl font-bold">
                    My Cart
                </h2>

                {cart.length === 0 ? (
                    <div className="text-center">
                        <h2>Cart Empty</h2>
                    </div>
                ) : (
                    <div className="flex gap-8">
                        <div className="flex flex-col gap-4">
                            {cart.map((product) => (
                                <HorizontalProductCart
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>

                        <PriceDetails />
                    </div>
                )}
            </main>
        </>
    );
};