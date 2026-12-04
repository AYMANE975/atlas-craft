import { useState } from 'react';
import './Accueil.css';
import './Boutique.css';
import './Commande.css';

function Connexion() {
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [message, setMessage] = useState('');

  function seConnecter() {
    if (!email || !motDePasse) {
      setMessage('Veuillez remplir tous les champs.');
      return;
    }
    if (!email.includes('@')) {
      setMessage('Adresse e-mail invalide.');
      return;
    }
    setMessage('Bienvenue ' + email + ' !');
  }

  return (
    <div className="page" style={{ maxWidth: '480px' }}>
      <h1 className="page-titre" style={{ textAlign: 'center' }}>Connexion</h1>
      <p className="boutique-nombre" style={{ textAlign: 'center', marginTop: '8px' }}>
        Accédez à votre compte Atlas Craft
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '32px' }}>
        <input className="champ" type="email" placeholder="Adresse e-mail"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="champ" type="password" placeholder="Mot de passe"
          value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} />
        <button className="bouton" style={{ width: '100%', marginTop: '8px' }} onClick={seConnecter}>
          Se connecter
        </button>
        {message && (
  <p className="erreur" style={{ textAlign: 'center', color: message.startsWith('Bienvenue') ? '#2E7D32' : '#B5562F' }}>
    {message}
  </p>
)}
      </div>
    </div>
  );
}

export default Connexion;