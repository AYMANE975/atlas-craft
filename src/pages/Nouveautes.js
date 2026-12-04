import produits from '../data/Produit';
import CarteProduit from '../component/CarteProduit';
import './Accueil.css';
import './Boutique.css';

function Nouveautes({ ajouter }) {
  const nouveautes = produits.slice(-4).reverse();

  return (
    <div className="page">
      <p className="breadcrumb">Accueil • Nouveautés</p>
      <h1 className="page-titre">Nouveautés</h1>
      <p className="boutique-nombre">Les dernières pièces arrivées dans notre atelier</p>

      <div className="grille">
        {nouveautes.map((p) => (
          <CarteProduit key={p.id} produit={p} ajouter={ajouter} />
        ))}
      </div>
    </div>
  );
}

export default Nouveautes;