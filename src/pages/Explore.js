import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getAllProfiles } from '../data/profiles';
import { useAuth } from '../context/AuthContext';

function CategoryIcon({ category }) {
  if (category === 'Langues') {
    return (
      <svg width="29" height="29" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3 12h18M12 3c2.3 2.5 3.5 5.5 3.5 9S14.3 18.5 12 21c-2.3-2.5-3.5-5.5-3.5-9S9.7 5.5 12 3Z" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  if (category === 'Technologie') {
    return (
      <svg width="29" height="29" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M14 4l-4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="29" height="29" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m15.5 5.5 3 3M4 20l4.2-1 10.3-10.3a2.1 2.1 0 0 0-3-3L5.2 16 4 20Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="m15.5 15.5 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function FilterIcon({ category }) {
  if (category === 'Tout') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.8" />
        <rect x="14" y="4" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.8" />
        <rect x="4" y="14" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.8" />
        <rect x="14" y="14" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  return <CategoryIcon category={category} />;
}

function SkillCard({ member, selected, onSelect }) {
  const tone = member.category.toLowerCase();

  return (
    <article
      className={`skill-card ${selected ? 'skill-card--selected' : ''}`}
      role="button"
      tabIndex="0"
      onClick={() => onSelect(member.id)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(member.id);
        }
      }}
    >
      <div className="skill-card__top">
        <span className={`skill-card__icon skill-card__icon--${tone}`}>
          <CategoryIcon category={member.category} />
        </span>
        <span className={`skill-card__category skill-card__category--${tone}`}>
          {member.category}
        </span>
      </div>
      <h3>{member.title}</h3>
      <p className="skill-card__description">{member.description}</p>
      <div className="skill-card__member">
        <img src={member.avatar} alt="" />
        <div className="skill-card__identity">
          <strong>{member.name}</strong>
          <span>Souhaite apprendre</span>
        </div>
        <svg className="skill-card__arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <span className={`skill-card__wants skill-card__wants--${tone}`}>{member.wants}</span>
    </article>
  );
}

function Explore() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Tout');
  const [selected, setSelected] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();
  const members = useMemo(
    () => getAllProfiles().filter((member) => member.id !== user.id),
    [user.id]
  );

  function openProfile(memberId) {
    setSelected(memberId);
    navigate(`/profil/${memberId}`);
  }

  const filteredMembers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return members.filter((member) => {
      const matchesCategory = category === 'Tout' || member.category === category;
      const matchesSearch =
        !normalizedQuery ||
        member.title.toLowerCase().includes(normalizedQuery) ||
        member.name.toLowerCase().includes(normalizedQuery) ||
        member.description.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });
  }, [category, members, query]);

  function resetFilters() {
    setQuery('');
    setCategory('Tout');
  }

  return (
    <div className="explore-page">
      <Navbar />
      <main className="explore-main">
        <section className="explore-shell">
          <div className="explore-heading">
            <p className="eyebrow">LA COMMUNAUTÉ</p>
            <h1>Explorer les compétences</h1>
            <p>Trouvez un savoir à apprendre et une personne avec qui l'échanger.</p>
          </div>

          <div className="explore-toolbar">
            <label className="explore-search">
              <SearchIcon />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher une compétence..."
              />
            </label>
            <button className="explore-reset" type="button" onClick={resetFilters}>
              Réinitialiser
            </button>
          </div>

          <div className="explore-filters" aria-label="Catégories de compétences">
            {['Tout', 'Langues', 'Technologie', 'Créativité'].map((filter) => (
              <button
                key={filter}
                type="button"
                className={`filter-button ${category === filter ? 'filter-button--active' : ''}`}
                onClick={() => setCategory(filter)}
              >
                <FilterIcon category={filter} />
                <span>{filter}</span>
              </button>
            ))}
          </div>

          <div className="explore-results-header">
            <h2>Membres disponibles</h2>
            <span>{filteredMembers.length} {filteredMembers.length === 1 ? 'résultat' : 'résultats'}</span>
          </div>

          <div className="skill-grid">
            {filteredMembers.map((member) => (
              <SkillCard
                key={member.id}
                member={member}
                selected={selected === member.id}
                onSelect={openProfile}
              />
            ))}
          </div>

          <div className="community-note">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 7h10m0 0-3-3m3 3-3 3M17 17H7m0 0 3 3m-3-3 3-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p>Un échange se construit à deux : proposez un savoir que vous aimez transmettre.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Explore;
