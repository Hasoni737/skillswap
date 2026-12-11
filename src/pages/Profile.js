import React from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getProfile } from '../data/profiles';

function LocationIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21s6-5.7 6-12a6 6 0 1 0-12 0c0 6.3 6 12 6 12Z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="9" r="2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m5 12 4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ExchangeIcon() {
  return (
    <svg width="35" height="35" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 7h10m0 0-3-3m3 3-3 3M17 17H7m0 0 3 3m-3-3 3-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Profile() {
  const { id } = useParams();
  const profile = getProfile(id);

  if (!profile) {
    return (
      <div className="profile-page">
        <Navbar />
        <main className="profile-main">
          <section className="profile-shell">
            <h1>Profil introuvable</h1>
            <Link className="profile-back" to="/explorer">
              <span aria-hidden="true">←</span>
              Retour à l’exploration
            </Link>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="profile-page">
      <Navbar />
      <main className="profile-main">
        <section className="profile-shell">
          <Link className="profile-back" to="/explorer">
            <span aria-hidden="true">←</span>
            Retour à l’exploration
          </Link>

          <header className="profile-header">
            <img className="profile-avatar" src={profile.avatar} alt={profile.name} />
            <div className="profile-heading">
              <p>MEMBRE DE LA COMMUNAUTÉ</p>
              <h1>{profile.name}</h1>
              <span className="profile-location">
                <LocationIcon />
                {profile.location}
              </span>
            </div>
            <div className="profile-status">
              <CheckIcon />
              {profile.availability}
            </div>
          </header>

          <nav className="profile-progress" aria-label="Progression de l’échange">
            <span className="profile-progress__step profile-progress__step--active">
              <b>1</b> Choisir un membre
            </span>
            <span className="profile-progress__chevron" aria-hidden="true">›</span>
            <span className="profile-progress__step">
              <b>2</b> Proposer un échange
            </span>
            <span className="profile-progress__chevron" aria-hidden="true">›</span>
            <span className="profile-progress__step">
              <b>3</b> Confirmation
            </span>
          </nav>

          <div className="profile-layout">
            <div className="profile-content">
              <section className="profile-card profile-about">
                <h2>À propos</h2>
                <p>{profile.about}</p>
              </section>

              <div className="profile-skills">
                <section className="profile-card profile-skills__card">
                  <h2>Compétences proposées</h2>
                  {profile.offered.map((skill) => (
                    <span key={skill} className="profile-skill profile-skill--purple">{skill}</span>
                  ))}
                </section>

                <section className="profile-card profile-skills__card">
                  <h2>Compétences recherchées</h2>
                  {profile.wanted.map((skill) => (
                    <span key={skill} className="profile-skill profile-skill--green">{skill}</span>
                  ))}
                </section>
              </div>
            </div>

            <aside className="exchange-card">
              <span className="exchange-card__icon"><ExchangeIcon /></span>
              <h2>Prêt à échanger ?</h2>
              <p>Choisissez ce que vous pouvez transmettre et ce que vous aimeriez apprendre.</p>
              <Link className="exchange-card__button" to={`/demande/${profile.id}`}>
                Proposer un échange <ArrowIcon />
              </Link>
              <p className="exchange-card__note">
                <ClockIcon />
                Planifiez le créneau ensemble.
              </p>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Profile;
