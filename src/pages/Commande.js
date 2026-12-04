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
      setErreur('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    valider(infos);
    navigate('/confirmation');
  }

  return (
    <div className="page">
      <p className="breadcrumb">Accueil • Panier • Commande</p>
      <h1 className="page-titre">Finaliser la commande</h1>
      <p className="boutique-nombre">Livraison et paiement</p>

      <div className="panier">
        <div>
          <h2 className="form-titre">Adresse de livraison</h2>
          <div className="form-grille">
            <input className="champ" name="nom" placeholder="Nom complet" value={infos.nom} onChange={changer} />
            <input className="champ" name="telephone" placeholder="Téléphone" value={infos.telephone} onChange={changer} />
            <input className="champ champ-large" name="adresse" placeholder="Adresse" value={infos.adresse} onChange={changer} />
            <input className="champ" name="ville" placeholder="Ville" value={infos.ville} onChange={changer} />
            <input className="champ" name="codePostal" placeholder="Code postal" value={infos.codePostal} onChange={changer} />
          </div>

          <h2 className="form-titre">Mode de paiement</h2>
          <div className="paiement">
            <span className="radio"></span>
            <div>
              <p className="paiement-titre">Paiement à la livraison</p>
              <p className="paiement-texte">Payez en espèces à la réception de votre commande</p>
            </div>
          </div>
        </div>

        <div className="recap">
          <h2 className="recap-titre">Récapitulatif</h2>
          <div className="recap-ligne"><span>Sous-total</span><span>{total} DH</span></div>
          <div className="recap-ligne"><span>Livraison</span><span>Gratuite</span></div>
          <div className="recap-ligne"><span>Paiement</span><span>À la livraison</span></div>
          <div className="recap-total"><span>Total</span><span>{total} DH</span></div>
          <button className="bouton" onClick={confirmer}>Confirmer la commande</button>
          {erreur && <p className="erreur">{erreur}</p>}
        </div>
      </div>
    </div>
  );
}

export default Commande;