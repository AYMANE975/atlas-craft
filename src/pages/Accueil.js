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
        <h1 className="hero-titre">L'artisanat marocain, chez vous</h1>
        <p className="hero-texte">
          Des pièces uniques faites à la main par des artisans du Maroc.
        </p>
        <Link to="/boutique" className="bouton">Découvrir la boutique</Link>
      </section>

      <section className="page">
        <h2 className="section-titre">Meilleures ventes</h2>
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