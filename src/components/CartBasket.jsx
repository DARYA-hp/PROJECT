import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function CartBasket({ close }) {
  const { state, dispatch } = useCart();

  const totalPrice = state.cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <div className="cart-basket">
      <h1>Shopping Cart</h1>

      {state.cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Shopping Cart is Empty</p>
          <Link to="/">Back To Store</Link>
        </div>
      ) : (
        <>
          <button className="close-btn" onClick={close}>x</button>

          <div className="cart-list">
            {state.cartItems.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="cart-info">
                  <h4>{item.title}</h4>
                  <p>${item.price}</p>
                  <div className="qty-control">
                    <button onClick={() => dispatch({ type: "INCREMENT", payload: item.id })}>+</button>
                    <span>{item.qty}</span>
                    <button onClick={() => dispatch({ type: "DECREMENT", payload: item.id })}>-</button>
                  </div>
                </div>
                <button onClick={() => dispatch({ type: "REMOVE", payload: item.id })}>x</button>
              </div>
            ))}
          </div>

          <div className="cart-footer">
            <div className="footer-details">
              <strong>Total Price:</strong>
              <h4>${totalPrice.toFixed(2)}</h4>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default CartBasket;
