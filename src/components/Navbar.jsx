import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Fashion</Link>
      <Link to="/electronics">Electronics</Link>
      <Link to="/groceries">Groceries</Link>
    </nav>
  );
}

export default Navbar;