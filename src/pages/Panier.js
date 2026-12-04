import { Link } from 'react-router-dom';
import './Accueil.css';
import './Panier.css';

function Panier({ panier, modifier, supprimer }) {
  const total = panier.reduce((somme, item) => somme + item.prix * item.quantite, 0);
  const nombre = panier.reduce((somme, item) => somme + item.quantite, 0);

  if (panier.length === 0) {
    return (
      <div className="page">
        <h1 className="page-titre">Votre panier est vide</h1>
        <Link to="/boutique" className="bouton">Découvrir la boutique</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <p className="breadcrumb">Accueil • Panier</p>
      <h1 className="page-titre">Mon panier</h1>
      <p className="boutique-nombre">{nombre} articles</p>

      <div className="panier">
        <div>
          {panier.map((item) => (
            <div className="article" key={item.id}>
              <img src={item.image} alt={item.nom} />

              <div className="article-infos">
                <p className="article-nom">{item.nom}</p>
                <p className="article-origine">Poterie • {item.origine}</p>
                <div className="quantite">
                  <button onClick={() => modifier(item.id, -1)}>−</button>
                  <span>{item.quantite}</span>
                  <button onClick={() => modifier(item.id, 1)}>+</button>
                </div>
              </div>

              <div className="article-droite">
                <p className="article-prix">{item.prix * item.quantite} DH</p>
                <button className="lien-gris" onClick={() => supprimer(item.id)}>Supprimer</button>
              </div>
            </div>
          ))}
        </div>

        <div className="recap">
          <h2 className="recap-titre">Récapitulatif</h2>
          <div className="recap-ligne"><span>Sous-total</span><span>{total} DH</span></div>
          <div className="recap-ligne"><span>Livraison</span><span>Gratuite</span></div>
          <div className="recap-ligne"><span>Paiement</span><span>À la livraison</span></div>
          <div className="recap-total"><span>Total</span><span>{total} DH</span></div>
          <Link to="/commande" className="bouton">Passer la commande</Link>
        </div>
      </div>
    </div>
  );
}

export default Panier;