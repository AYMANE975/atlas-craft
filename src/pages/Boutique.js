import produits from '../data/Produit';
import CarteProduit from '../component/CarteProduit';
import './Boutique.css';

function Boutique({ajouter}) {
  return (
    <div className="page">
      <p className="breadcrumb">Accueil • Boutique</p>
      <h1 className="page-titre">Poterie marocaine</h1>

      <div className="boutique-barre">
        <span className="boutique-nombre">{produits.length} produits</span>
        <span>Trier par : Popularité ▾</span>
      </div>

      <div className="grille">
        {produits.map((p) => (
          <CarteProduit key={p.id} produit={p} ajouter={ajouter} />
        ))}
      </div>
    </div>
  );
}

export default Boutique;