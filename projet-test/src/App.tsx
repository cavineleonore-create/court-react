import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import About from './pages/About';
import NotFound from './pages/NotFound';
import RepertoireCat from './components/RepertoireCat';
import CatDetails from './pages/CatDetails';
import Connexion from './pages/Connexion';
import Search from './pages/Search';
import Edit from './pages/Edit';
import Add from './pages/Add';
import Login from './pages/Login';
import Accueil from './pages/Accueil';
import './App.css';

export default function App() {
  return (
  <div>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/login" replace />} />
          <Route path="home" element={<Accueil />} /> {/* Route pour la page d'accueil */}
          <Route path="login" element={<Login />} /> {/* Route pour la page d'authentification */}
          <Route path="search" element={<Search />} /> {/* Route pour la page de recherche */}
          <Route path="about" element={<About />} /> {/* Route pour la page "À propos" */}
          <Route path="cats" element={<RepertoireCat />} /> {/* Route pour la liste des cats */}
          <Route path="*" element={<NotFound />} /> {/* Route pour gérer les pages non trouvées */}
          <Route path="cats/:id" element={<CatDetails />} /> {/* Route pour l'aperçu des détails d'un chat selon son id */}
          <Route path="connexion" element={<Connexion />} /> {/* Route pour se connecter */}
          <Route path="/cats/edit/:id" element={<Edit />} /> {/* Route pour modifier les détails d'un chat selon son id */}
          <Route path="/cats/add" element={<Add />} /> {/* Route pour modifier les détails d'un chat selon son id */}     
     
        </Route>
      </Routes>
  </div>
  );
}
