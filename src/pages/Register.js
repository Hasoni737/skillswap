import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import PasswordField from '../components/PasswordField';
import { useAuth } from '../context/AuthContext';
import '../styles/Auth.css';
import '../styles/Register.css';

function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [avatar, setAvatar] = useState('');
  const [teachSkills, setTeachSkills] = useState('');
  const [learnSkills, setLearnSkills] = useState('');
  const [bio, setBio] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, isReady, authError } = useAuth();
  const navigate = useNavigate();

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
        setAvatar(reader.result);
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

  async function submitRegistration(event) {
    event.preventDefault();
    setError('');

    if (
      !fullName.trim() ||
      !email.trim() ||
      !city.trim() ||
      !teachSkills.trim() ||
      !learnSkills.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }
    if (!acceptedTerms) {
      setError('Veuillez accepter les conditions d’utilisation.');
      return;
    }

    const profile = {
      fullName: fullName.trim(),
      email: email.trim(),
      city: city.trim(),
      avatar,
      teachSkills: teachSkills.split(',').map((skill) => skill.trim()).filter(Boolean),
      learnSkills: learnSkills.split(',').map((skill) => skill.trim()).filter(Boolean),
      bio: bio.trim(),
    };

    setIsSubmitting(true);
    try {
      const result = await register({ profile, password });
      if (!result.success) {
        setError(result.message);
        return;
      }
      navigate('/explorer', { replace: true });
    } catch (registrationError) {
      console.error('Could not register the local SkillSwap account.', registrationError);
      setError('Impossible de créer le compte dans ce navigateur. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-page register-page">
      <Navbar />
      <main className="auth-main">
        <section className="auth-card register-card">
          <header className="auth-card__heading">
            <p className="auth-eyebrow">SKILLSWAP</p>
            <h1>Rejoignez SkillSwap</h1>
            <p>Créez votre compte et commencez à partager vos compétences.</p>
          </header>

          <form className="auth-form register-form" onSubmit={submitRegistration} noValidate>
            <label className="auth-field" htmlFor="register-name">
              <span>Nom complet</span>
              <input
                className="auth-input"
                id="register-name"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                required
              />
            </label>

            <label className="auth-field" htmlFor="register-city">
              <span>Ville</span>
              <input
                className="auth-input"
                id="register-city"
                type="text"
                autoComplete="address-level2"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                required
              />
            </label>

            <label className="auth-field" htmlFor="register-email">
              <span>Adresse e-mail</span>
              <input
                className="auth-input"
                id="register-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>

            <label className="auth-field" htmlFor="register-teach-skills">
              <span>Compétences que je peux enseigner</span>
              <input
                className="auth-input"
                id="register-teach-skills"
                type="text"
                value={teachSkills}
                onChange={(event) => setTeachSkills(event.target.value)}
                placeholder="Séparez les compétences par des virgules"
                required
              />
            </label>

            <label className="auth-field" htmlFor="register-learn-skills">
              <span>Compétences que je veux apprendre</span>
              <input
                className="auth-input"
                id="register-learn-skills"
                type="text"
                value={learnSkills}
                onChange={(event) => setLearnSkills(event.target.value)}
                placeholder="Séparez les compétences par des virgules"
                required
              />
            </label>

            <label className="auth-field" htmlFor="register-bio">
              <span>Description (facultative)</span>
              <textarea
                className="auth-input auth-textarea"
                id="register-bio"
                rows="3"
                value={bio}
                onChange={(event) => setBio(event.target.value)}
              />
            </label>

            <label className="auth-field" htmlFor="register-avatar">
              <span>Photo de profil (facultative)</span>
              <input
                className="auth-file-input"
                id="register-avatar"
                type="file"
                accept="image/*"
                onChange={readProfileImage}
              />
            </label>
            {avatar && <img className="auth-avatar-preview" src={avatar} alt="Aperçu du profil" />}

            <PasswordField
              id="register-password"
              label="Mot de passe"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
            />

            <PasswordField
              id="register-confirm-password"
              label="Confirmer le mot de passe"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              autoComplete="new-password"
            />

            <label className="auth-checkbox register-terms">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(event) => setAcceptedTerms(event.target.checked)}
              />
              <span>J'accepte les conditions d'utilisation</span>
            </label>

            {(error || authError) && <p className="auth-error" role="alert">{error || authError}</p>}

            <button className="auth-submit" type="submit" disabled={!isReady || isSubmitting || Boolean(authError)}>
              {isSubmitting ? 'Création en cours…' : 'Créer mon compte'}
            </button>
          </form>

          <p className="auth-switch">
            Vous avez déjà un compte ? <Link to="/login">Se connecter</Link>
          </p>
          <p className="auth-disclaimer">
            Simulation locale uniquement : n’utilisez pas un vrai mot de passe.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Register;
