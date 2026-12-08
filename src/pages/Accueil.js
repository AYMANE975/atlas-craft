import { Link } from 'react-router-dom';
import produits from '../data/Produit';
import CarteProduit from '../component/CarteProduit';
import './Accueil.css';

function Accueil({ajouter}) {
  const meilleuresVentes = produits.slice(0, 4);

  return (
    <div>
      <section
  className="hero"
  style={{
    backgroundImage:
      "linear-gradient(to right, #EFEDEA 0%, #EFEDEA 45%, rgba(239,237,234,0) 100%), url('/images/hero.jpg')",
  }}
>
        <h1 className="hero-titre">Moroccan craftsmanship, at your home</h1>
        <p className="hero-texte">
          Unique handmade pieces by artisans from Morocco.
        </p>
        <Link to="/boutique" className="bouton">Discover the shop</Link>
      </section>

      <section className="page">
        <h2 className="section-titre">Best sellers</h2>
        <div className="grille">
          {meilleuresVentes.map((p) => (
            <CarteProduit key={p.id} produit={p} ajouter={ajouter} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Accueil;