import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import PasswordField from '../components/PasswordField';
import { useAuth } from '../context/AuthContext';
import '../styles/Auth.css';
import '../styles/Login.css';

const REMEMBERED_EMAIL_KEY = 'skillswap_remembered_email';

function Login() {
  const rememberedEmail = localStorage.getItem(REMEMBERED_EMAIL_KEY) || '';
  const [email, setEmail] = useState(rememberedEmail);
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(Boolean(rememberedEmail));
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, isReady, authError } = useAuth();
  const navigate = useNavigate();

  async function submitLogin(event) {
    event.preventDefault();
    setError('');

    const normalizedEmail = email.trim();
    if (!normalizedEmail || !password) {
      setError('Veuillez renseigner votre adresse e-mail et votre mot de passe.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await login(normalizedEmail, password);
      if (!result.success) {
        setError(result.message);
        return;
      }

      if (rememberMe) {
        localStorage.setItem(REMEMBERED_EMAIL_KEY, normalizedEmail);
      } else {
        localStorage.removeItem(REMEMBERED_EMAIL_KEY);
      }
      navigate('/explorer', { replace: true });
    } catch (loginError) {
      console.error('Could not authenticate the local SkillSwap account.', loginError);
      setError('Impossible de vérifier le compte dans ce navigateur. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-page login-page">
      <Navbar />
      <main className="auth-main">
        <section className="auth-card login-card">
          <header className="auth-card__heading">
            <p className="auth-eyebrow">SKILLSWAP</p>
            <h1>Bienvenue sur SkillSwap</h1>
            <p>Connectez-vous pour partager vos compétences.</p>
          </header>

          <form className="auth-form" onSubmit={submitLogin} noValidate>
            <label className="auth-field" htmlFor="login-email">
              <span>Adresse e-mail</span>
              <input
                className="auth-input"
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>

            <PasswordField
              id="login-password"
              label="Mot de passe"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />

            <div className="login-options">
              <label className="auth-checkbox">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                />
                <span>Se souvenir de moi</span>
              </label>
              <a className="login-forgot" href="#mot-de-passe-oublie">Mot de passe oublié ?</a>
            </div>

            {(error || authError) && <p className="auth-error" role="alert">{error || authError}</p>}

            <button className="auth-submit" type="submit" disabled={!isReady || isSubmitting || Boolean(authError)}>
              {isSubmitting ? 'Connexion en cours…' : 'Se connecter'}
            </button>
          </form>

          <p className="auth-switch">
            Pas encore de compte ? <Link to="/register">Créer un compte</Link>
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

export default Login;
