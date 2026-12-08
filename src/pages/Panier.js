import { Link } from 'react-router-dom';
import './Accueil.css';
import './Panier.css';

function Panier({ panier, modifier, supprimer }) {
  const total = panier.reduce((somme, item) => somme + item.prix * item.quantite, 0);
  const nombre = panier.reduce((somme, item) => somme + item.quantite, 0);

  if (panier.length === 0) {
    return (
      <div className="page">
        <h1 className="page-titre">Your cart is empty</h1>
        <Link to="/boutique" className="bouton">Discover the shop</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <p className="breadcrumb">Home • Cart</p>
      <h1 className="page-titre">My cart</h1>
      <p className="boutique-nombre">{nombre} items</p>

      <div className="panier">
        <div>
          {panier.map((item) => (
            <div className="article" key={item.id}>
              <img src={item.image} alt={item.nom} />

              <div className="article-infos">
                <p className="article-nom">{item.nom}</p>
                <p className="article-origine">Pottery • {item.origine}</p>
                <div className="quantite">
                  <button onClick={() => modifier(item.id, -1)}>−</button>
                  <span>{item.quantite}</span>
                  <button onClick={() => modifier(item.id, 1)}>+</button>
                </div>
              </div>

              <div className="article-droite">
                <p className="article-prix">{item.prix * item.quantite} DH</p>
                <button className="lien-gris" onClick={() => supprimer(item.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div className="recap">
          <h2 className="recap-titre">Order summary</h2>
          <div className="recap-ligne"><span>Subtotal</span><span>{total} DH</span></div>
          <div className="recap-ligne"><span>Shipping</span><span>Free</span></div>
          <div className="recap-ligne"><span>Payment</span><span>On delivery</span></div>
          <div className="recap-total"><span>Total</span><span>{total} DH</span></div>
          <Link to="/commande" className="bouton">Proceed to checkout</Link>
        </div>
      </div>
    </div>
  );
}

export default Panier;