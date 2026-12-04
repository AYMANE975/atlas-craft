import { Link } from 'react-router-dom';
import './CarteProduit.css';

function CarteProduit({ produit,ajouter }) {
  return (
    <div className="carte">
      <Link to={`/produit/${produit.id}`}>
        <img src={produit.image} alt={produit.nom} />
      </Link>
      <div className="carte-infos">
        <div>
          <p className="carte-nom">{produit.nom}</p>
          <p className="carte-prix">{produit.prix} DH</p>
        </div>
        <button className="carte-ajouter" onClick={() => ajouter(produit)}>Ajouter au panier</button>
      </div>
    </div>
  );
}

export default CarteProduit;