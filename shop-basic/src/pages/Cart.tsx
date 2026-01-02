import type { Product } from "../types";
import { useState } from "react";

function Cart() {
  const [cart, setCart] = useState<Product[]>(
    JSON.parse(localStorage.getItem("cart") || "[]")
  );

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleClearCart = () => {
    localStorage.removeItem("cart");
    setCart([]); // cập nhật lại state để UI thay đổi ngay
  };

  const handleCheckout = () => {
    alert("Bạn đã thanh toán thành công!");
    handleClearCart(); // xoá giỏ hàng sau khi thanh toán
  };

  return (
    <div className="cart-container">
      <h2>🛒 Giỏ hàng của bạn</h2>

      {cart.map((item, idx) => (
        <div key={idx} className="cart-item">
          <span>{item.name}</span>
          <span>{item.price.toLocaleString()} ₫</span>
        </div>
      ))}

      <div className="cart-total">
        Tổng thanh toán : {total.toLocaleString()} ₫
      </div>

      <button onClick={handleCheckout}>Thanh toán ngay</button>

      <button onClick={handleClearCart} style={{ marginLeft: "10px" }}>
        ❌ Xoá toàn bộ giỏ hàng
      </button>
    </div>
  );
}

export default Cart;
