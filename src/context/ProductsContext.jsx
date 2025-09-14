import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../Services/axios";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { dispatch } = useCart();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const increase = () => setQty(prev => prev + 1);
  const decrease = () => { if (qty > 1) setQty(prev => prev - 1); };
  const addToCart = () => dispatch({ type: "ADD", payload: { ...product, qty } });

  if (!product) return <p>Loading product...</p>;

  return (
    <div className="product-details-page">
      <img src={product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>${product.price}</p>
      <div>
        <button onClick={decrease}>-</button>
        <span>{qty}</span>
        <button onClick={increase}>+</button>
      </div>
      <button onClick={addToCart}>Add To Cart</button>
    </div>
  );
}

export default ProductDetails;
