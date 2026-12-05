import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './component/Navbar';
import Accueil from './pages/Accueil';
import Boutique from './pages/Boutique';
import DetailProduit from './pages/DetailProduit';
import Panier from './pages/Panier';
import Commande from './pages/Commande';
import Confirmation from './pages/Confirmation';
import Nouveautes from './pages/Nouveautes';
import APropos from './pages/APropos';
import Connexion from './pages/Connexion';
import './App.css';

function App() {
  const [panier, setPanier] = useState([]);
  const [commande, setCommande] = useState(null);

function validerCommande(infos) {
  const total = panier.reduce((s, item) => s + item.prix * item.quantite, 0);
  setCommande({ ...infos, total, numero: '#AC-' + Date.now().toString().slice(-6) });
  setPanier([]);
}

  function ajouterAuPanier(produit) {
    const existe = panier.find((item) => item.id === produit.id);
    if (existe) {
      setPanier(panier.map((item) =>
        item.id === produit.id ? { ...item, quantite: item.quantite + 1 } : item
      ));
    } else {
      setPanier([...panier, { ...produit, quantite: 1 }]);
    }
  }

  function modifierQuantite(id, changement) {
    setPanier(panier.map((item) =>
      item.id === id
        ? { ...item, quantite: Math.max(1, item.quantite + changement) }
        : item
    ));
  }

  function supprimer(id) {
    setPanier(panier.filter((item) => item.id !== id));
  }

  const nombreArticles = panier.reduce((total, item) => total + item.quantite, 0);

  return (
    <div>
      <Navbar nombre={nombreArticles} />
      <Routes>
        <Route path="/" element={<Accueil ajouter={ajouterAuPanier} />} />
        <Route path="/boutique" element={<Boutique ajouter={ajouterAuPanier} />} />
        <Route path="/produit/:id" element={<DetailProduit ajouter={ajouterAuPanier} />} />
        <Route
          path="/panier"
          element={<Panier panier={panier} modifier={modifierQuantite} supprimer={supprimer} />}
        />
        <Route path="/commande" element={<Commande panier={panier} valider={validerCommande} />} />
        <Route path="/confirmation" element={<Confirmation commande={commande} />} />
        <Route path="/nouveautes" element={<Nouveautes ajouter={ajouterAuPanier} />} />
        <Route path="/a-propos" element={<APropos />} />
        <Route path="/connexion" element={<Connexion />} />
      </Routes>
      <p className="signature">Réalisé par Aymane El Haimer & Adam Elmallaly</p>
    </div>
  );
}

export default App;