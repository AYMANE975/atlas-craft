import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Accueil.css';
import './Panier.css';
import './Commande.css';

function Commande({ panier, valider }) {
  const navigate = useNavigate();
  const [infos, setInfos] = useState({ nom: '', telephone: '', adresse: '', ville: '', codePostal: '' });
  const [erreur, setErreur] = useState('');

  const total = panier.reduce((s, item) => s + item.prix * item.quantite, 0);

  function changer(e) {
    setInfos({ ...infos, [e.target.name]: e.target.value });
  }

  function confirmer() {
    if (!infos.nom || !infos.telephone || !infos.adresse || !infos.ville) {
      setErreur('Please fill in all required fields.');
      return;
    }
    valider(infos);
    navigate('/confirmation');
  }

  return (
    <div className="page">
      <p className="breadcrumb">Home • Cart • Checkout</p>
      <h1 className="page-titre">Checkout</h1>
      <p className="boutique-nombre">Delivery and payment</p>

      <div className="panier">
        <div>
          <h2 className="form-titre">Shipping address</h2>
          <div className="form-grille">
            <input className="champ" name="nom" placeholder="Full name" value={infos.nom} onChange={changer} />
            <input className="champ" name="telephone" placeholder="Phone" value={infos.telephone} onChange={changer} />
            <input className="champ champ-large" name="adresse" placeholder="Address" value={infos.adresse} onChange={changer} />
            <input className="champ" name="ville" placeholder="City" value={infos.ville} onChange={changer} />
            <input className="champ" name="codePostal" placeholder="Postal code" value={infos.codePostal} onChange={changer} />
          </div>

          <h2 className="form-titre">Payment method</h2>
          <div className="paiement">
            <span className="radio"></span>
            <div>
              <p className="paiement-titre">Cash on delivery</p>
              <p className="paiement-texte">Pay in cash when you receive your order</p>
            </div>
          </div>
        </div>

        <div className="recap">
          <h2 className="recap-titre">Order summary</h2>
          <div className="recap-ligne"><span>Subtotal</span><span>{total} DH</span></div>
          <div className="recap-ligne"><span>Shipping</span><span>Free</span></div>
          <div className="recap-ligne"><span>Payment</span><span>On delivery</span></div>
          <div className="recap-total"><span>Total</span><span>{total} DH</span></div>
          <button className="bouton" onClick={confirmer}>Confirm order</button>
          {erreur && <p className="erreur">{erreur}</p>}
        </div>
      </div>
    </div>
  );
}

export default Commande;