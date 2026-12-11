import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <a className="footer__brand" href="#top" aria-label="Retour à l'accueil">
          <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M7 7h10m0 0-3-3m3 3-3 3M17 17H7m0 0 3 3m-3-3 3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>SkillSwap</span>
        </a>
        <p>Des savoirs à partager, pas de prix à payer.</p>
        <p className="footer__copyright">© SkillSwap</p>
      </div>
    </footer>
  );
}

export default Footer;
