import { Link } from 'react-router-dom';
import './Accueil.css';
import './Panier.css';
import './Confirmation.css';

function Confirmation({ commande }) {
  if (!commande) {
    return (
      <div className="confirmation">
        <h1 className="confirmation-titre">No order in progress</h1>
        <Link to="/boutique" className="bouton">Discover the shop</Link>
      </div>
    );
  }

  return (
    <div className="confirmation">
      <div className="icone-succes">✓</div>
      <h1 className="confirmation-titre">Thank you for your order!</h1>
      <p className="confirmation-texte">
        Your order has been placed. You will pay on delivery.
      </p>

      <div className="details">
        <div className="recap-ligne"><span>Order number</span><span>{commande.numero}</span></div>
        <div className="recap-ligne"><span>Name</span><span>{commande.nom}</span></div>
        <div className="recap-ligne"><span>Total</span><span>{commande.total} DH</span></div>
        <div className="recap-ligne"><span>Estimated delivery</span><span>3 to 5 days</span></div>
      </div>

      <Link to="/boutique" className="bouton">Continue shopping</Link>
    </div>
  );
}

export default Confirmation;