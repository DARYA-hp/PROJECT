import { createContext, useContext, useEffect, useReducer } from "react";

const CartContext = createContext();

const initialState = {
  cartItems: JSON.parse(localStorage.getItem("cartItems")) || []
};

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      const existingItem = state.cartItems.find(i => i.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cartItems: state.cartItems.map(i =>
            i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
          )
        };
      }
      return { ...state, cartItems: [...state.cartItems, { ...action.payload, qty: 1 }] };

    case "INCREMENT":
      return {
        ...state,
        cartItems: state.cartItems.map(i =>
          i.id === action.payload ? { ...i, qty: i.qty + 1 } : i
        )
      };

    case "DECREMENT":
      return {
        ...state,
        cartItems: state.cartItems
          .map(i => i.id === action.payload ? { ...i, qty: i.qty - 1 } : i)
          .filter(i => i.qty > 0)
      };

    case "REMOVE":
      return { ...state, cartItems: state.cartItems.filter(i => i.id !== action.payload) };

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
  }, [state.cartItems]);

  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
