import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar({nombre}) {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">Atlas Craft</NavLink>

      <div className="nav-links">
        <NavLink to="/" end>Accueil</NavLink>
        <NavLink to="/boutique">Boutique</NavLink>
        <NavLink to="/nouveautes">Nouveautés</NavLink>
        <NavLink to="/a-propos">À propos</NavLink>
      </div>

      <div className="nav-right">
        <NavLink to="/panier">Panier ({nombre})</NavLink>
        <NavLink to="/connexion">Connexion</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;