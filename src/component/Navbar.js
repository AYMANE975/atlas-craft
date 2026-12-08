import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar({nombre}) {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">Atlas Craft</NavLink>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/boutique">Shop</NavLink>
        <NavLink to="/nouveautes">New Arrivals</NavLink>
        <NavLink to="/a-propos">About</NavLink>
      </div>

      <div className="nav-right">
        <NavLink to="/panier">Cart ({nombre})</NavLink>
        <NavLink to="/connexion">Sign in</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;