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
      setMessage('Please fill in all fields.');
      return;
    }
    if (!email.includes('@')) {
      setMessage('Invalid email address.');
      return;
    }
    setMessage('Welcome ' + email + '!');
  }

  return (
    <div className="page" style={{ maxWidth: '480px' }}>
      <h1 className="page-titre" style={{ textAlign: 'center' }}>Sign in</h1>
      <p className="boutique-nombre" style={{ textAlign: 'center', marginTop: '8px' }}>
        Access your Atlas Craft account
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '32px' }}>
        <input className="champ" type="email" placeholder="Email address"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="champ" type="password" placeholder="Password"
          value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} />
        <button className="bouton" style={{ width: '100%', marginTop: '8px' }} onClick={seConnecter}>
          Sign in
        </button>
        {message && (
  <p className="erreur" style={{ textAlign: 'center', color: message.startsWith('Welcome') ? '#2E7D32' : '#B5562F' }}>
    {message}
  </p>
)}
      </div>
    </div>
  );
}

export default Connexion;