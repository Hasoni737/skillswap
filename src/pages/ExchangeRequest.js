import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getProfile } from '../data/profiles';
import { saveExchangeRequest } from '../data/exchangeRequests';
import { useAuth } from '../context/AuthContext';
import '../styles/ExchangeRequest.css';

const suggestedMessages = [
  (name) => `Bonjour ${name}, j’aimerais échanger avec vous et en apprendre davantage sur vos compétences.`,
  (name) => `Bonjour ${name}, votre profil m’intéresse. Seriez-vous disponible pour un échange ?`,
  (name) => `Bonjour ${name}, je serais ravi(e) de partager mes connaissances avec vous.`,
];

function ExchangeRequest() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const profile = getProfile(id);
  const [offeredSkill, setOfferedSkill] = useState('');
  const [wantedSkill, setWantedSkill] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (!profile) {
    return (
      <div className="exchange-request-page">
        <Navbar />
        <main className="exchange-request-main">
          <section className="exchange-request-shell">
            <h1>Profil introuvable</h1>
            <Link className="exchange-request-back" to="/explorer">
              <span aria-hidden="true">←</span>
              Retour à l’exploration
            </Link>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  function submitRequest(event) {
    event.preventDefault();
    if (!offeredSkill || !wantedSkill) {
      setError('Veuillez choisir les deux compétences avant d’envoyer votre demande.');
      return;
    }

    const senderProfile = getProfile(user.id);
    if (!senderProfile) {
      setError('Votre profil est introuvable. Veuillez le compléter avant d’envoyer une demande.');
      return;
    }

    let request;
    try {
      request = saveExchangeRequest({
        senderUserId: user.id,
        senderName: senderProfile.name,
        senderAvatar: senderProfile.avatar,
        recipientUserId: profile.id,
        offeredSkill,
        requestedSkill: wantedSkill,
        message,
      });
    } catch (requestError) {
      console.error('Could not save the local exchange request.', requestError);
      setError('Impossible d’enregistrer la demande dans ce navigateur. Veuillez réessayer.');
      return;
    }

    navigate(`/confirmation/${profile.id}`, {
      state: {
        recipient: profile.id,
        recipientInfo: {
          id: profile.id,
          name: profile.name,
          avatar: profile.avatar,
        },
        offeredSkill,
        wantedSkill,
        message,
        requestId: request.id,
      },
    });
  }

  return (
    <div className="exchange-request-page">
      <Navbar />
      <main className="exchange-request-main">
        <div className="exchange-request-intro">
          <section className="exchange-request-shell">
            <Link className="exchange-request-back" to={`/profil/${profile.id}`}>
              <span aria-hidden="true">←</span>
              Retour au profil
            </Link>
            <h1>Demande d’échange</h1>
            <p>Choisissez les compétences à échanger, puis ajoutez un mot pour faire connaissance.</p>
            <nav className="exchange-request-progress" aria-label="Progression de l’échange">
              <span className="exchange-request-progress__step">
                <b>1</b> Choisir un membre
              </span>
              <span className="exchange-request-progress__chevron" aria-hidden="true">›</span>
              <span className="exchange-request-progress__step exchange-request-progress__step--active" aria-current="step">
                <b>2</b> Proposer un échange
              </span>
              <span className="exchange-request-progress__chevron" aria-hidden="true">›</span>
              <span className="exchange-request-progress__step">
                <b>3</b> Confirmation
              </span>
            </nav>
          </section>
        </div>

        <section className="exchange-request-shell exchange-request-layout">
          <form className="exchange-request-form" onSubmit={submitRequest} noValidate>
            <h2>Votre proposition</h2>
            <div className="exchange-request-skills">
              <label className="exchange-request-field">
                <span>Je propose</span>
                <select
                  value={offeredSkill}
                  onChange={(event) => {
                    const selected = event.target.value;
                    setOfferedSkill(selected);
                    if (selected && wantedSkill) setError('');
                  }}
                  aria-invalid={Boolean(error && !offeredSkill)}
                  aria-describedby={error && !offeredSkill ? 'exchange-request-error' : undefined}
                >
                  <option value="">Choisir une compétence</option>
                  {profile.wanted.map((skill) => (
                    <option key={skill} value={skill}>{skill}</option>
                  ))}
                </select>
              </label>

              <label className="exchange-request-field">
                <span>Je souhaite apprendre</span>
                <select
                  value={wantedSkill}
                  onChange={(event) => {
                    const selected = event.target.value;
                    setWantedSkill(selected);
                    if (offeredSkill && selected) setError('');
                  }}
                  aria-invalid={Boolean(error && !wantedSkill)}
                  aria-describedby={error && !wantedSkill ? 'exchange-request-error' : undefined}
                >
                  <option value="">Choisir une compétence</option>
                  {profile.offered.map((skill) => (
                    <option key={skill} value={skill}>{skill}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="exchange-request-message">
              <label className="exchange-request-field" htmlFor="exchange-request-message">
                <span>Message (facultatif)</span>
                <input
                  type="text"
                  id="exchange-request-message"
                  list="exchange-request-suggestions"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Choisir un message suggéré..."
                />
              </label>
              <datalist id="exchange-request-suggestions">
                {suggestedMessages.map((makeMessage, index) => (
                  <option key={index} value={makeMessage(profile.name)} />
                ))}
              </datalist>
            </div>

            {error && <p className="exchange-request-error" id="exchange-request-error" role="alert">{error}</p>}

            <div className="exchange-request-actions">
              <Link className="exchange-request-cancel" to={`/profil/${profile.id}`}>Annuler</Link>
              <button className="exchange-request-submit" type="submit">
                Envoyer la demande
                <span aria-hidden="true">➤</span>
              </button>
            </div>
          </form>

          <aside className="exchange-request-summary" aria-live="polite">
            <h2>Récapitulatif</h2>
            <div className="exchange-request-recipient">
              <img src={profile.avatar} alt="" />
              <div>
                <span>Destinataire</span>
                <strong>{profile.name}</strong>
              </div>
            </div>
            <div className="exchange-request-summary__skills">
              <div>
                <span>Vous proposez</span>
                <strong>{offeredSkill || 'Choisir une compétence'}</strong>
              </div>
              <div>
                <span>Vous souhaitez apprendre</span>
                <strong>{wantedSkill || 'Choisir une compétence'}</strong>
              </div>
            </div>
            <p className="exchange-request-pending">
              La demande reste en attente jusqu’à la réponse de {profile.name}.
            </p>
          </aside>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default ExchangeRequest;
