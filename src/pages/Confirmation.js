import { Link } from 'react-router-dom';
import './Accueil.css';
import './Panier.css';
import './Confirmation.css';

function Confirmation({ commande }) {
  if (!commande) {
    return (
      <div className="confirmation">
        <h1 className="confirmation-titre">Aucune commande en cours</h1>
        <Link to="/boutique" className="bouton">Découvrir la boutique</Link>
      </div>
    );
  }

  return (
    <div className="confirmation">
      <div className="icone-succes">✓</div>
      <h1 className="confirmation-titre">Merci pour votre commande !</h1>
      <p className="confirmation-texte">
        Votre commande a bien été enregistrée. Vous paierez à la livraison.
      </p>

      <div className="details">
        <div className="recap-ligne"><span>Numéro de commande</span><span>{commande.numero}</span></div>
        <div className="recap-ligne"><span>Nom</span><span>{commande.nom}</span></div>
        <div className="recap-ligne"><span>Total</span><span>{commande.total} DH</span></div>
        <div className="recap-ligne"><span>Livraison estimée</span><span>3 à 5 jours</span></div>
      </div>

      <Link to="/boutique" className="bouton">Continuer mes achats</Link>
    </div>
  );
}

export default Confirmation;