import { useParams } from 'react-router-dom';
import produits from '../data/Produit';
import './Accueil.css';
import './DetailProduit.css';

function DetailProduit({ ajouter }) {
  const { id } = useParams();
  const produit = produits.find((p) => p.id === Number(id));

  if (!produit) {
    return <div className="page"><h1>Product not found</h1></div>;
  }

  return (
    <div className="page">
      <p className="breadcrumb">Home • Shop • {produit.nom}</p>

      <div className="detail">
        <img src={produit.image} alt={produit.nom} />

        <div>
          <h1 className="detail-titre">{produit.nom}</h1>
          <p className="detail-sous-titre">Handcrafted pottery from {produit.origine}</p>
          <p className="detail-prix">{produit.prix} DH</p>
          <p className="detail-texte">
            Shaped and hand-painted by Moroccan artisans.
            Every piece is unique, made of natural terracotta.
          </p>

          <div className="detail-boutons">
            <button
              className="bouton"
              onClick={() => ajouter(produit)}
              style={{ border: 'none', cursor: 'pointer', marginTop: 0 }}
            >
              Add to cart
            </button>
            <button className="bouton-contour">Add to favorites</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailProduit;