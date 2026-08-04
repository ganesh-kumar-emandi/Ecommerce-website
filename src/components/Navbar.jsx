import { useNavigate } from "react-router-dom";
import { useCart } from "../context/cart-context.jsx";
import "../styles/Navbar.css";

export const Navbar = () => {
  const navigate = useNavigate();
  const { cart } = useCart();

  return (
    <header className="navbar-header">
      <nav className="navbar">

        {/* Logo */}
        <div className="navbar-logo" onClick={() => navigate("/")}>
          ShopIt
        </div>

        {/* Nav Links */}
        <ul className="navbar-links">
          <li><a className="navbar-link" onClick={() => navigate("/")}>All</a></li>
          <li><a className="navbar-link">Eletronics</a></li>
          <li><a className="navbar-link">Clothes</a></li>
          <li><a className="navbar-link">Furniture</a></li>
        </ul>

        {/* Right Actions */}
        <div className="navbar-actions">
          <button
            className="navbar-action-btn"
            onClick={() => navigate("/cart")}
          >
            Cart
            {cart.length > 0 && (
              <span className="cart-badge">{cart.length}</span>
            )}
          </button>
          <button className="navbar-action-btn">
            Logout
          </button>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;