import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from backend
  useEffect(() => {
    axios.get("http://localhost:5050/Product")   // 👈 backend route
      .then(response => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products List</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
          {products.map((p) => (
            <div key={p._id} style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "8px" }}>
              <img src={p.imageUrl} alt={p.name} width="100%" />
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <strong>Rs. {p.price}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
