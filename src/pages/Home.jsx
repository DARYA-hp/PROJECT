import React from "react";
import { useProduct } from "../context/ProductContext";
import Header from "../components/Header";
import Card from "../components/Card";

function Home() {
  const { products } = useProduct();

  return (
    <div className="container-fluid">
      <Header />
      <div className="container">
        <div className="products">
          {products.length > 0 ? (
            products.map(item => <Card key={item.id} Product={item} />)
          ) : (
            <p>Loading products...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
