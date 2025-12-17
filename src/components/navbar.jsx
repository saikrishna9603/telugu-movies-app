import { Link } from "react-router-dom";
import '../css/Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="navbar-item">
          MovieApp
        </Link>
              </div>
              <div className="navbar-links">
        <Link to="/" className="navbar-item">
          Home  
        </Link>
        <Link to="/favourites" className="navbar-item">
          Favourites
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;
