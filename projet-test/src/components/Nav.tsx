import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export function Nav() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <nav className="bg-purple-900 text-white p-4">
            <div className="flex justify-between items-center">
                <span className="font-bold text-white">MonAppReact</span>
                {/* Menu Écran Large */}
                <div className="hidden md:flex items-center gap-6">
                    <NavLink to="/home" className="hover:text-purple-300">Accueil</NavLink>
                    <NavLink to="/search" className="hover:text-purple-300">Rechercher</NavLink>
                    <NavLink to="/about" className="hover:text-purple-300">À propos</NavLink>
                    <NavLink to="/cats" className="hover:text-purple-300">Cats</NavLink>
                    <NavLink to="/cats/add" className="hover:text-purple-300">Ajouter</NavLink>
                    <NavLink to="/connexion" className="hover:text-purple-300">Connexion</NavLink>
                    <NavLink to="/login" className="text-red-600 border border-red-600 rounded-2xl p-2 hover:bg-red-600 hover:text-white">Déconnexion</NavLink>
                </div>
                {/* Bouton Burger Mobile */}
                <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">{/*inverse isOpen*/}
                {isOpen ? "✕" : "☰"}
                </button>
            </div>
            {/* Menu Déroulant Mobile */}
        {isOpen && (
            <div className="md:hidden flex flex-col gap-2 mt-3 pt-3 border-t border-slate-800">
                <NavLink to="/home" onClick={() => setIsOpen(false)}>Accueil</NavLink>{/*inverse isOpen*/}
                <NavLink to="/search" onClick={() => setIsOpen(false)}>Rechercher</NavLink>
                <NavLink to="/about" onClick={() => setIsOpen(false)}>À propos</NavLink>
                <NavLink to="/cats" onClick={() => setIsOpen(false)}>Cats</NavLink>
                <NavLink to="/cats/add" onClick={() => setIsOpen(false)}>Ajouter</NavLink>
                <NavLink to="/connexion" onClick={() => setIsOpen(false)}>Connexion</NavLink>
                <NavLink to="/login" className="text-red-600 border border-red-600 rounded-2xl p-2" onClick={() => setIsOpen(false)}>Déconnexion</NavLink>
            </div>
        )}
        </nav>
    );
}

export default Nav;