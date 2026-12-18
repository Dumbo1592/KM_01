import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="site-header">
      <NavLink className="brand" to="/" end aria-label="KM:01 홈">KM:01</NavLink>
      <nav aria-label="주 메뉴">
        <NavLink to="/products?category=shoes">러닝화</NavLink>
        <NavLink to="/products">러닝 용품</NavLink>
      </nav>
    </header>
  );
}
