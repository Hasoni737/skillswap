import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import mayaAvatar from '../assets/avatar-1.png';
import thomasAvatar from '../assets/avatar-2.png';

function GlobeIcon() {
  return (
    <svg width="29" height="29" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 12h18M12 3c2.3 2.5 3.5 5.5 3.5 9S14.3 18.5 12 21c-2.3-2.5-3.5-5.5-3.5-9S9.7 5.5 12 3Z" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg width="29" height="29" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M14 4l-4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PenIcon() {
  return (
    <svg width="29" height="29" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m15.5 5.5 3 3M4 20l4.2-1 10.3-10.3a2.1 2.1 0 0 0-3-3L5.2 16 4 20Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ExchangeIcon() {
  return (
    <svg width="35" height="35" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 7h10m0 0-3-3m3 3-3 3M17 17H7m0 0 3 3m-3-3 3-3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeroCard({ avatar, name, skill, accent }) {
  return (
    <article className="hero-card">
      <div className="hero-card__person">
        <img src={avatar} alt="" />
        <div>
          <strong>{name}</strong>
          <span>Propose</span>
        </div>
      </div>
      <div className={`hero-card__skill hero-card__skill--${accent}`}>{skill}</div>
    </article>
  );
}

function PopularSkill({ icon, title, category, tone }) {
  return (
    <Link className="popular-card" to="/explorer">
      <span className={`popular-card__icon popular-card__icon--${tone}`}>{icon}</span>
      <span className="popular-card__text">
        <strong>{title}</strong>
        <span>{category}</span>
      </span>
      <svg className="popular-card__arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}

function Home() {
  return (
    <div id="top" className="home">
      <Navbar />

      <main>
        <section className="hero">
          <div className="hero__inner">
            <div className="hero__copy">
              <p className="eyebrow eyebrow--hero">LA COMMUNAUTÉ D'ÉCHANGE</p>
              <h1>Partagez vos talents.<br />Apprenez des autres.</h1>
              <p className="hero__description">
                Une langue, une passion, un savoir-faire : échangez ce que
                <br className="desktop-break" /> vous savez contre ce que vous rêvez d'apprendre.
              </p>
              <div className="hero__actions">
                <Link className="button button--primary" to="/explorer">
                  Explorer les compétences <ArrowIcon />
                </Link>
                <a className="button button--secondary" href="#principe">
                  Comment ça marche ?
                </a>
              </div>
              <p className="hero__note">
                <span aria-hidden="true">✓</span> Sans argent, à votre rythme.
              </p>
            </div>

            <div className="exchange-visual" aria-label="Illustration d'un échange de talents">
              <div className="exchange-visual__title">
                <span>UN ÉCHANGE, DEUX TALENTS</span>
                <span>01 / 01</span>
              </div>
              <div className="orbit orbit--one"></div>
              <div className="orbit orbit--two"></div>
              <span className="plus plus--top">+</span>
              <span className="plus plus--bottom">+</span>
              <span className="dot dot--one"></span>
              <span className="dot dot--two"></span>
              <HeroCard avatar={mayaAvatar} name="Maya Laurent" skill="Anglais conversationnel" accent="purple" />
              <HeroCard avatar={thomasAvatar} name="Thomas Bernard" skill="Développement Java" accent="green" />
              <div className="exchange-badge"><ExchangeIcon /></div>
            </div>
          </div>
        </section>

        <section id="explorer" className="popular">
          <div className="content-shell">
            <div className="popular__header">
              <div>
                <p className="eyebrow">À DÉCOUVRIR</p>
                <h2>Compétences populaires</h2>
              </div>
              <Link className="button button--outline" to="/explorer">
                Tout explorer <ArrowIcon />
              </Link>
            </div>

            <div className="popular__grid">
              <PopularSkill icon={<GlobeIcon />} title="Anglais conversationnel" category="Langues" tone="purple" />
              <PopularSkill icon={<CodeIcon />} title="Développement Java" category="Technologie" tone="green" />
              <PopularSkill icon={<PenIcon />} title="Design sur Figma" category="Créativité" tone="pink" />
            </div>
          </div>
        </section>

        <section id="principe" className="principle">
          <div className="content-shell">
            <p className="eyebrow">LE PRINCIPE</p>
            <div className="principle__grid">
              <article className="principle-step">
                <span className="principle-step__number">01</span>
                <div>
                  <h3>Trouvez une compétence</h3>
                  <p>Explorez les savoirs de la communauté.</p>
                </div>
              </article>
              <article className="principle-step">
                <span className="principle-step__number">02</span>
                <div>
                  <h3>Proposez un échange</h3>
                  <p>Choisissez ce que vous voulez partager.</p>
                </div>
              </article>
              <article className="principle-step">
                <span className="principle-step__number">03</span>
                <div>
                  <h3>Apprenez ensemble</h3>
                  <p>Organisez une première séance à deux.</p>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
