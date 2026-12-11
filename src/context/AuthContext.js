import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getUserProfiles, saveUserProfile, saveUserProfiles } from '../data/userProfiles';

const ACCOUNTS_STORAGE_KEY = 'skillswap_auth_accounts';
const LEGACY_USERS_STORAGE_KEY = 'skillswap_registered_users';
const SESSION_STORAGE_KEY = 'skillswap_current_user';
const AuthContext = createContext(null);
let legacyMigrationPromise;

function readStoredJson(key, fallback) {
  const storedValue = localStorage.getItem(key);
  if (!storedValue) return fallback;

  try {
    return JSON.parse(storedValue);
  } catch (error) {
    console.error(`Could not read ${key} from localStorage.`, error);
    localStorage.removeItem(key);
    return fallback;
  }
}

function readStoredAccounts() {
  const accounts = readStoredJson(ACCOUNTS_STORAGE_KEY, []);
  if (Array.isArray(accounts)) return accounts;

  console.error('The saved SkillSwap account list is invalid; clearing it.');
  localStorage.removeItem(ACCOUNTS_STORAGE_KEY);
  return [];
}

function readStoredSession() {
  const session = readStoredJson(SESSION_STORAGE_KEY, null);
  if (session && typeof session.id === 'string' && typeof session.email === 'string') {
    return { id: session.id, email: session.email };
  }

  if (session) {
    console.error('The saved SkillSwap session is invalid; clearing it.');
    localStorage.removeItem(SESSION_STORAGE_KEY);
  }
  return null;
}

function createSalt() {
  if (!window.crypto || !window.crypto.subtle || !window.crypto.getRandomValues) {
    throw new Error('Secure browser cryptography is unavailable.');
  }

  const bytes = window.crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function hashPassword(password, salt) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error('Secure browser cryptography is unavailable.');
  }

  const passwordKey = await window.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const hash = await window.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: new TextEncoder().encode(salt),
      iterations: 100000,
      hash: 'SHA-256',
    },
    passwordKey,
    256
  );

  return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function migrateLegacyAccounts() {
  const legacyUsers = readStoredJson(LEGACY_USERS_STORAGE_KEY, null);
  if (legacyUsers === null) return;
  if (!Array.isArray(legacyUsers)) {
    console.error('The legacy SkillSwap account list is invalid; clearing it.');
    localStorage.removeItem(LEGACY_USERS_STORAGE_KEY);
    return;
  }

  const accounts = readStoredAccounts();
  const profiles = getUserProfiles();

  for (const legacyUser of legacyUsers) {
    if (
      !legacyUser ||
      typeof legacyUser.id !== 'string' ||
      typeof legacyUser.email !== 'string'
    ) {
      console.error('Skipping an invalid legacy SkillSwap account.');
      continue;
    }

    const email = legacyUser.email.trim().toLowerCase();
    const existingAccount = accounts.find(
      (account) => account.id === legacyUser.id || account.email === email
    );

    if (!existingAccount && typeof legacyUser.password === 'string') {
      const passwordSalt = createSalt();
      accounts.push({
        id: legacyUser.id,
        email,
        passwordSalt,
        passwordHash: await hashPassword(legacyUser.password, passwordSalt),
      });
    }

    if (!profiles.some((profile) => profile.userId === legacyUser.id)) {
      profiles.push({
        userId: legacyUser.id,
        fullName: legacyUser.fullName || '',
        email,
        city: '',
        avatar: '',
        teachSkills: [],
        learnSkills: [],
        bio: '',
      });
    }
  }

  localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
  saveUserProfiles(profiles);
  localStorage.removeItem(LEGACY_USERS_STORAGE_KEY);
}

function ensureLegacyAccountsMigrated() {
  if (!legacyMigrationPromise) {
    legacyMigrationPromise = migrateLegacyAccounts();
  }
  return legacyMigrationPromise;
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredSession);
  const [isReady, setIsReady] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    let isMounted = true;
    ensureLegacyAccountsMigrated()
      .then(() => {
        if (!isMounted) return;
        setUser(readStoredSession());
        setIsReady(true);
      })
      .catch((error) => {
        console.error('Could not migrate local SkillSwap accounts.', error);
        if (!isMounted) return;
        setUser(null);
        setAuthError('Impossible de préparer les comptes enregistrés dans ce navigateur.');
        setIsReady(true);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const account = readStoredAccounts().find(
      (savedAccount) => savedAccount.email.toLowerCase() === normalizedEmail
    );

    if (!account) {
      return { success: false, message: 'Adresse e-mail ou mot de passe incorrect.' };
    }

    const passwordHash = await hashPassword(password, account.passwordSalt);
    if (passwordHash !== account.passwordHash) {
      return { success: false, message: 'Adresse e-mail ou mot de passe incorrect.' };
    }

    const session = { id: account.id, email: account.email };
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    setUser(session);
    return { success: true };
  }, []);

  const register = useCallback(async ({ profile, password }) => {
    const normalizedEmail = profile.email.trim().toLowerCase();
    const accounts = readStoredAccounts();
    const emailAlreadyUsed = accounts.some(
      (savedAccount) => savedAccount.email.toLowerCase() === normalizedEmail
    );

    if (emailAlreadyUsed) {
      return { success: false, message: 'Un compte existe déjà avec cette adresse e-mail.' };
    }

    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const passwordSalt = createSalt();
    const passwordHash = await hashPassword(password, passwordSalt);
    const account = { id, email: normalizedEmail, passwordSalt, passwordHash };
    const savedProfile = { ...profile, userId: id, email: normalizedEmail };
    const session = { id, email: normalizedEmail };

    saveUserProfile(savedProfile);
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify([...accounts, account]));
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    setUser(session);
    return { success: true };
  }, []);

  const updateUserProfile = useCallback((profile) => {
    if (!user) {
      return { success: false, message: 'Votre session a expiré. Veuillez vous reconnecter.' };
    }

    const normalizedEmail = profile.email.trim().toLowerCase();
    const accounts = readStoredAccounts();
    const account = accounts.find((savedAccount) => savedAccount.id === user.id);
    const emailAlreadyUsed = accounts.some(
      (savedAccount) => savedAccount.id !== user.id && savedAccount.email === normalizedEmail
    );

    if (!account) {
      return { success: false, message: 'Le compte associé à ce profil est introuvable.' };
    }
    if (emailAlreadyUsed) {
      return { success: false, message: 'Un compte existe déjà avec cette adresse e-mail.' };
    }

    const updatedProfile = { ...profile, userId: user.id, email: normalizedEmail };
    const updatedAccounts = accounts.map((savedAccount) => (
      savedAccount.id === user.id ? { ...savedAccount, email: normalizedEmail } : savedAccount
    ));
    const session = { id: user.id, email: normalizedEmail };

    saveUserProfile(updatedProfile);
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(updatedAccounts));
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    setUser(session);
    return { success: true, profile: updatedProfile };
  }, [user]);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isReady, authError, login, register, updateUserProfile, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return context;
}

export { AuthProvider, useAuth };
