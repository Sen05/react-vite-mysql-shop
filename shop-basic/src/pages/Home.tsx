import { useEffect, useState } from "react";
import axios from "axios";
import type { Product } from "../types";
import { useNavigate } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get<Product[]>("http://localhost:3001/products").then((res) => {
      setProducts(res.data);
    });
  }, []);

  const addToCart = (product: Product) => {
    const cart: Product[] = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} đã được thêm vào giỏ hàng!`);
  };

  return (
    <div className="container">
      <h2>🛍️ Cửa Hàng Công Nghệ</h2>

      {/* Nút mở giỏ hàng */}
      <button
        onClick={() => navigate("/cart")}
        style={{ marginBottom: "20px", padding: "10px" }}
      >
        🛒 Mở giỏ hàng
      </button>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image_url} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.price.toLocaleString()}₫</p>
            <button onClick={() => addToCart(p)}>Thêm vào giỏ</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
