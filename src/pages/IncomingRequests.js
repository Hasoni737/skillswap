import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getIncomingRequests, getRequestSender, updateIncomingRequestStatus } from '../data/exchangeRequests';
import { useAuth } from '../context/AuthContext';
import '../styles/IncomingRequests.css';

const requestStatusLabels = {
  pending: 'En attente',
  accepted: 'Acceptée',
  rejected: 'Refusée',
};

function formatRequestDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date inconnue';
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}

function IncomingRequests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState(() => getIncomingRequests(user.id));

  function changeStatus(request, status) {
    updateIncomingRequestStatus(user.id, request.id, status, request.isSample);
    setRequests(getIncomingRequests(user.id));
  }

  return (
    <div className="incoming-requests-page">
      <Navbar />
      <main className="incoming-requests-main">
        <section className="incoming-requests-shell">
          <header className="incoming-requests-heading">
            <p className="incoming-requests-eyebrow">MON ESPACE</p>
            <h1>Mes demandes</h1>
            <p>Retrouvez les propositions d’échange reçues par votre profil.</p>
          </header>

          <div className="incoming-requests-list">
            {requests.map((request) => {
              const sender = getRequestSender(request);
              const statusLabel = requestStatusLabels[request.status] || 'En attente';

              return (
                <article className="incoming-request-card" key={request.id}>
                  <header className="incoming-request-card__header">
                    <div className="incoming-request-sender">
                      <img src={sender.avatar} alt={sender.name} />
                      <div>
                        <strong>{sender.name}</strong>
                        <span>{formatRequestDate(request.createdAt)}</span>
                      </div>
                    </div>
                    <div className="incoming-request-badges">
                      {request.isSample && <span className="incoming-request-sample">Exemple</span>}
                      <span className={`incoming-request-status incoming-request-status--${request.status}`}>
                        {statusLabel}
                      </span>
                    </div>
                  </header>

                  <div className="incoming-request-skills">
                    <div>
                      <span>La personne propose</span>
                      <strong>{request.offeredSkill}</strong>
                    </div>
                    <div>
                      <span>Elle souhaite apprendre</span>
                      <strong>{request.requestedSkill}</strong>
                    </div>
                  </div>

                  <p className="incoming-request-message">
                    {request.message || 'Aucun message ajouté.'}
                  </p>

                  {request.status === 'pending' && (
                    <div className="incoming-request-actions">
                      <button type="button" onClick={() => changeStatus(request, 'accepted')}>
                        Accepter
                      </button>
                      <button type="button" onClick={() => changeStatus(request, 'rejected')}>
                        Refuser
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default IncomingRequests;
