import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

function SwapIcon({ size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M7 7h10m0 0-3-3m3 3-3 3M17 17H7m0 0 3 3m-3-3 3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    navigate('/logout', { replace: true });
  }

  return (
    <header className="navbar navbar--auth">
      <div className="navbar__inner">
        <a className="brand" href="#top" aria-label="SkillSwap, accueil">
          <span className="brand__mark"><SwapIcon /></span>
          <span>SkillSwap</span>
        </a>

        <nav className="navbar__links navbar__links--auth" aria-label="Navigation principale">
          <NavLink className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`} to="/" end>Accueil</NavLink>
          {user ? (
            <>
              <NavLink className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`} to="/explorer">Explorer</NavLink>
              <NavLink className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`} to="/mes-demandes">Mes demandes</NavLink>
              <NavLink className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`} to="/mon-profil">Mon profil</NavLink>
              <button className="nav-link navbar__logout" type="button" onClick={handleLogout}>Déconnexion</button>
            </>
          ) : (
            <>
              <NavLink className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`} to="/login">Connexion</NavLink>
              <NavLink className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`} to="/register">Inscription</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
