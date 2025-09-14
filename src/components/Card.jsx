import { TbListDetails, TbShoppingBagCheck } from "react-icons/tb";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Card({ Product }) {
  const { state, dispatch } = useCart();
  const cartItem = state.cartItems.find(item => item.id === Product.id);
  const [qty, setQty] = useState(cartItem ? cartItem.qty : 0);

  useEffect(() => setQty(cartItem ? cartItem.qty : 0), [cartItem]);

  const addToCart = () => dispatch({ type: "ADD", payload: Product });
  const increment = () => dispatch({ type: "INCREMENT", payload: Product.id });
  const decrement = () => {
    if (qty === 1) dispatch({ type: "REMOVE", payload: Product.id });
    else dispatch({ type: "DECREMENT", payload: Product.id });
  };

  return (
    <div className="card">
      <img src={Product.image} alt={Product.title} />
      <h3>{Product.title}</h3>
      <p>${Product.price}</p>
      <Link to={`/product/${Product.id}`}><TbListDetails /></Link>
      {qty === 0 ? (
        <button onClick={addToCart}><TbShoppingBagCheck /></button>
      ) : (
        <span>
          <button onClick={decrement}>-</button>
          <span>{qty}</span>
          <button onClick={increment}>+</button>
        </span>
      )}
    </div>
  );
}

export default Card;
