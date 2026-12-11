import React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getProfile } from '../data/profiles';
import '../styles/Confirmation.css';

function ConfirmationProgress() {
  return (
    <nav className="confirmation-progress" aria-label="Progression de l’échange">
      <span className="confirmation-progress__step">
        <b>1</b>
        Choisir un membre
      </span>
      <span className="confirmation-progress__chevron" aria-hidden="true">›</span>
      <span className="confirmation-progress__step">
        <b>2</b>
        Proposer un échange
      </span>
      <span className="confirmation-progress__chevron" aria-hidden="true">›</span>
      <span className="confirmation-progress__step confirmation-progress__step--active" aria-current="step">
        <b>3</b>
        Confirmation
      </span>
    </nav>
  );
}

function ConfirmationActions() {
  return (
    <div className="confirmation-actions">
      <Link className="confirmation-button confirmation-button--secondary" to="/">
        Retour à l’accueil
      </Link>
      <Link className="confirmation-button confirmation-button--primary" to="/explorer">
        Continuer à explorer
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

function Confirmation() {
  const { id } = useParams();
  const location = useLocation();
  const profile = getProfile(id);
  const request = location.state;
  const recipientInfo =
    profile && request?.recipientInfo?.id === profile.id
      ? request.recipientInfo
      : profile;
  const hasRequestDetails = Boolean(
    profile &&
    request?.recipient === profile.id &&
    request?.offeredSkill &&
    request?.wantedSkill
  );

  return (
    <div className="confirmation-page">
      <Navbar />
      <main className="confirmation-main">
        <section className="confirmation-shell">
          {profile && <ConfirmationProgress />}

          {hasRequestDetails ? (
            <article className="confirmation-card">
              <span className="confirmation-success-icon" aria-hidden="true">
                <svg width="25" height="25" viewBox="0 0 24 24" fill="none">
                  <path d="m5 12 4 4L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h1>Demande envoyée !</h1>
              <p className="confirmation-subtitle">Votre proposition est en attente de réponse.</p>

              <div className="confirmation-recipient">
                <div className="confirmation-recipient__identity">
                  <img src={recipientInfo.avatar} alt="" />
                  <strong>{recipientInfo.name}</strong>
                </div>
                <span className="confirmation-status">En attente</span>
              </div>

              <div className="confirmation-skills">
                <div>
                  <span>Vous proposez</span>
                  <strong>{request.offeredSkill}</strong>
                </div>
                <div>
                  <span>Vous souhaitez apprendre</span>
                  <strong>{request.wantedSkill}</strong>
                </div>
              </div>

              <ConfirmationActions />
            </article>
          ) : (
            <article className="confirmation-card confirmation-card--unavailable">
              <h1>{profile ? 'Confirmation indisponible' : 'Membre introuvable'}</h1>
              <p className="confirmation-subtitle">
                {profile
                  ? 'Les détails de cette demande ne sont pas disponibles. Vous pouvez retourner à l’exploration pour en envoyer une nouvelle.'
                  : 'Le profil destinataire est introuvable. Vous pouvez retourner à l’exploration pour choisir un autre membre.'}
              </p>
              <ConfirmationActions />
            </article>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Confirmation;
