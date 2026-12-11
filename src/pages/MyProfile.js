import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { getUserProfile } from '../data/userProfiles';
import defaultAvatar from '../assets/avatar-1.png';
import '../styles/MyProfile.css';

function splitSkills(value) {
  return value.split(',').map((skill) => skill.trim()).filter(Boolean);
}

function toFormValues(profile) {
  return {
    ...profile,
    teachSkillsText: profile.teachSkills.join(', '),
    learnSkillsText: profile.learnSkills.join(', '),
  };
}

function MyProfile() {
  const { user, updateUserProfile } = useAuth();
  const [profile, setProfile] = useState(() => getUserProfile(user.id));
  const [form, setForm] = useState(() => {
    const savedProfile = getUserProfile(user.id);
    return savedProfile ? toFormValues(savedProfile) : null;
  });
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  function changeField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  function readProfileImage(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Veuillez choisir un fichier image.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError('L’image doit faire moins de 2 Mo.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((currentForm) => ({ ...currentForm, avatar: reader.result }));
        setError('');
      } else {
        setError('Impossible de lire cette image.');
      }
    };
    reader.onerror = () => {
      console.error('Could not read the selected profile image.', reader.error);
      setError('Impossible de lire cette image.');
    };
    reader.readAsDataURL(file);
  }

  function saveProfile(event) {
    event.preventDefault();
    setError('');
    setNotice('');

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.city.trim() ||
      !form.teachSkillsText.trim() ||
      !form.learnSkillsText.trim()
    ) {
      setError('Veuillez renseigner votre nom, votre e-mail, votre ville et vos compétences.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }

    const updatedProfile = {
      userId: user.id,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      city: form.city.trim(),
      avatar: form.avatar,
      teachSkills: splitSkills(form.teachSkillsText),
      learnSkills: splitSkills(form.learnSkillsText),
      bio: form.bio.trim(),
    };
    const result = updateUserProfile(updatedProfile);
    if (!result.success) {
      setError(result.message);
      return;
    }

    setProfile(result.profile);
    setForm(toFormValues(result.profile));
    setIsEditing(false);
    setNotice('Votre profil a été mis à jour.');
  }

  function cancelEdit() {
    setForm(profile ? toFormValues(profile) : null);
    setIsEditing(false);
    setError('');
    setNotice('');
  }

  return (
    <div className="my-profile-page">
      <Navbar />
      <main className="my-profile-main">
        <section className="my-profile-shell">
          {!profile ? (
            <div className="my-profile-card">
              <h1>Profil introuvable</h1>
              <p>Les informations associées à votre compte ne sont pas disponibles.</p>
            </div>
          ) : (
            <article className="my-profile-card">
              <header className="my-profile-header">
                <img
                  className="my-profile-avatar"
                  src={profile.avatar || defaultAvatar}
                  alt={profile.fullName}
                />
                <div className="my-profile-heading">
                  <p className="my-profile-eyebrow">MON ESPACE</p>
                  <h1>Mon profil</h1>
                  <p>{profile.fullName} · {profile.city}</p>
                </div>
                {!isEditing && (
                  <button
                    className="my-profile-edit-button"
                    type="button"
                    onClick={() => {
                      setError('');
                      setNotice('');
                      setIsEditing(true);
                    }}
                  >
                    Modifier mon profil
                  </button>
                )}
              </header>

              {notice && <p className="my-profile-notice" role="status">{notice}</p>}

              {isEditing ? (
                <form className="my-profile-form" onSubmit={saveProfile}>
                  <label>
                    <span>Nom complet</span>
                    <input name="fullName" value={form.fullName} onChange={changeField} required />
                  </label>
                  <label>
                    <span>Adresse e-mail</span>
                    <input name="email" type="email" value={form.email} onChange={changeField} required />
                  </label>
                  <label>
                    <span>Ville</span>
                    <input name="city" value={form.city} onChange={changeField} required />
                  </label>
                  <label>
                    <span>Compétences que je peux enseigner</span>
                    <input name="teachSkillsText" value={form.teachSkillsText} onChange={changeField} required />
                    <small>Séparez les compétences par des virgules.</small>
                  </label>
                  <label>
                    <span>Compétences que je veux apprendre</span>
                    <input name="learnSkillsText" value={form.learnSkillsText} onChange={changeField} required />
                    <small>Séparez les compétences par des virgules.</small>
                  </label>
                  <label>
                    <span>Description (facultative)</span>
                    <textarea name="bio" rows="4" value={form.bio} onChange={changeField} />
                  </label>
                  <label>
                    <span>Photo de profil (facultative)</span>
                    <input type="file" accept="image/*" onChange={readProfileImage} />
                  </label>
                  <div className="my-profile-form-avatar">
                    <img src={form.avatar || defaultAvatar} alt="Aperçu du profil" />
                    {form.avatar && (
                      <button
                        type="button"
                        onClick={() => setForm((currentForm) => ({ ...currentForm, avatar: '' }))}
                      >
                        Retirer la photo
                      </button>
                    )}
                  </div>

                  {error && <p className="my-profile-error" role="alert">{error}</p>}

                  <div className="my-profile-form-actions">
                    <button className="my-profile-save-button" type="submit">Enregistrer les modifications</button>
                    <button className="my-profile-cancel-button" type="button" onClick={cancelEdit}>Annuler</button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="my-profile-details">
                    <section>
                      <h2>Informations personnelles</h2>
                      <dl>
                        <div><dt>Ville</dt><dd>{profile.city}</dd></div>
                        <div><dt>E-mail</dt><dd>{profile.email}</dd></div>
                      </dl>
                    </section>
                    <section>
                      <h2>À propos</h2>
                      <p>{profile.bio || 'Aucune description pour le moment.'}</p>
                    </section>
                  </div>

                  <div className="my-profile-skills">
                    <section>
                      <h2>Compétences que je peux enseigner</h2>
                      <div className="my-profile-tags my-profile-tags--teach">
                        {profile.teachSkills.map((skill) => <span key={skill}>{skill}</span>)}
                      </div>
                    </section>
                    <section>
                      <h2>Compétences que je veux apprendre</h2>
                      <div className="my-profile-tags my-profile-tags--learn">
                        {profile.learnSkills.map((skill) => <span key={skill}>{skill}</span>)}
                      </div>
                    </section>
                  </div>
                </>
              )}
            </article>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default MyProfile;
