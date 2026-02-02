import { useEffect, useState } from "react";

function ProductList({ addToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div>
      <h2>Products</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        {products.map(item => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              width: "150px",
              textAlign: "center"
            }}
          >
            <img
              src={`http://localhost:5000${item.image}`}
              alt={item.name}
              style={{ width: "100px", height: "100px" }}
            />

            <h4>{item.name}</h4>
            <p>${item.price}</p>

            <button onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
