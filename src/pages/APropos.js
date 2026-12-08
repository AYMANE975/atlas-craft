import { Link } from 'react-router-dom';
import './Accueil.css';
import './Boutique.css';

function APropos() {
  return (
    <div className="page" style={{ maxWidth: '800px' }}>
      <p className="breadcrumb">Home • About</p>
      <h1 className="page-titre">About Atlas Craft</h1>

      <p className="hero-texte" style={{ maxWidth: '100%', marginTop: '32px', lineHeight: '26px' }}>
        Atlas Craft showcases handmade Moroccan pottery. We work directly with
        artisans from Safi, Fez, Marrakech and the Rif to offer unique pieces, shaped
        and painted using techniques passed down from generation to generation.
      </p>

      <p className="hero-texte" style={{ maxWidth: '100%', marginTop: '16px', lineHeight: '26px' }}>
        Every order is delivered anywhere in Morocco, with simple cash on delivery.
      </p>

      <Link to="/boutique" className="bouton">Discover the shop</Link>
    </div>
  );
}

export default APropos;