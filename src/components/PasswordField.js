import React, { useState } from 'react';

function PasswordField({ id, label, value, onChange, autoComplete }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <label className="auth-field" htmlFor={id}>
      <span>{label}</span>
      <span className="auth-password-control">
        <input
          className="auth-input"
          id={id}
          type={isVisible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          required
        />
        <button
          className="auth-password-toggle"
          type="button"
          onClick={() => setIsVisible((visible) => !visible)}
          aria-label={isVisible ? `Masquer ${label.toLowerCase()}` : `Afficher ${label.toLowerCase()}`}
          aria-pressed={isVisible}
        >
          {isVisible ? 'Masquer' : 'Afficher'}
        </button>
      </span>
    </label>
  );
}

export default PasswordField;
