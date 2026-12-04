import { useParams } from 'react-router-dom';
import produits from '../data/Produit';
import './Accueil.css';
import './DetailProduit.css';

function DetailProduit({ ajouter }) {
  const { id } = useParams();
  const produit = produits.find((p) => p.id === Number(id));

  if (!produit) {
    return <div className="page"><h1>Produit introuvable</h1></div>;
  }

  return (
    <div className="page">
      <p className="breadcrumb">Accueil • Boutique • {produit.nom}</p>

      <div className="detail">
        <img src={produit.image} alt={produit.nom} />

        <div>
          <h1 className="detail-titre">{produit.nom}</h1>
          <p className="detail-sous-titre">Poterie artisanale de {produit.origine}</p>
          <p className="detail-prix">{produit.prix} DH</p>
          <p className="detail-texte">
            Pièce façonnée et peinte à la main par des artisans marocains.
            Chaque pièce est unique, en terre cuite naturelle.
          </p>

          <div className="detail-boutons">
            <button
              className="bouton"
              onClick={() => ajouter(produit)}
              style={{ border: 'none', cursor: 'pointer', marginTop: 0 }}
            >
              Ajouter au panier
            </button>
            <button className="bouton-contour">Ajouter aux favoris</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailProduit;