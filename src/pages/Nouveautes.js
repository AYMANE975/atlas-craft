import produits from '../data/Produit';
import CarteProduit from '../component/CarteProduit';
import './Accueil.css';
import './Boutique.css';

function Nouveautes({ ajouter }) {
  const nouveautes = produits.slice(-4).reverse();

  return (
    <div className="page">
      <p className="breadcrumb">Home • New Arrivals</p>
      <h1 className="page-titre">New Arrivals</h1>
      <p className="boutique-nombre">The latest pieces from our workshop</p>

      <div className="grille">
        {nouveautes.map((p) => (
          <CarteProduit key={p.id} produit={p} ajouter={ajouter} />
        ))}
      </div>
    </div>
  );
}

export default Nouveautes;