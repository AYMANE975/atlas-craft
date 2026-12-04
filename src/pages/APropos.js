import { Link } from 'react-router-dom';
import './Accueil.css';
import './Boutique.css';

function APropos() {
  return (
    <div className="page" style={{ maxWidth: '800px' }}>
      <p className="breadcrumb">Accueil • À propos</p>
      <h1 className="page-titre">À propos d'Atlas Craft</h1>

      <p className="hero-texte" style={{ maxWidth: '100%', marginTop: '32px', lineHeight: '26px' }}>
        Atlas Craft met en valeur la poterie marocaine faite à la main. Nous travaillons
        directement avec des artisans de Safi, Fès, Marrakech et du Rif pour proposer des
        pièces uniques, façonnées et peintes selon des techniques transmises de génération
        en génération.
      </p>

      <p className="hero-texte" style={{ maxWidth: '100%', marginTop: '16px', lineHeight: '26px' }}>
        Chaque commande est livrée partout au Maroc, avec un paiement simple à la livraison.
      </p>

      <Link to="/boutique" className="bouton">Découvrir la boutique</Link>
    </div>
  );
}

export default APropos;