import { FiShoppingCart } from "react-icons/fi";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import CartBasket from "./CartBasket";

function Header() {
  const { state } = useCart();
  const qty = state.cartItems.length;

  const [cartOpen, setCartOpen] = useState(false);

  const toggleCart = () => setCartOpen(prev => !prev);

  return (
    <header className="header">
      <h1 className="logo">Store</h1>
      <SearchBar />
      <CategoryFilter />
      <div className="cart-icon" onClick={toggleCart} style={{ cursor: "pointer" }}>
        <FiShoppingCart />
        <span>{qty}</span>
      </div>

      {cartOpen && <CartBasket close={() => setCartOpen(false)} />}
    </header>
  );
}

export default Header;
