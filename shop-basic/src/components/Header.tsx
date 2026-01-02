import { NavLink } from "react-router-dom";
function Header() {
  return (
    <nav
      style={{
        padding: "10px",
        background: "#eee",
        display: "flex",
        gap: "20px",
      }}
    >
      {" "}
      <NavLink
        to="/"
        style={({ isActive }) => ({
          fontWeight: isActive ? "bold" : "normal",
          textDecoration: "none",
        })}
      >
        {" "}
        🏠 Trang chủ{" "}
      </NavLink>
      <NavLink
        to="/cart"
        style={({ isActive }) => ({
          fontWeight: isActive ? "bold" : "normal",
          textDecoration: "none",
        })}
      >
        🛒 Giỏ hàng
      </NavLink>
    </nav>
  );
}
export default Header;
