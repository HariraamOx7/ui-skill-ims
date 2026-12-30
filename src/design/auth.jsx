import React, { useId, useState } from 'react';
import { Button, Input } from './ui';
import { Icon } from './icons';
import campus from './images/campus.jpg';
import seal from './images/seal.png';

// Pages before signing in. Children go under the title.
export function AuthPage({ title, intro, children }) {
  return (
    <div className="ds ds-auth">
      <div className="ds-auth-side">
        <img src={campus} alt="" className="ds-auth-photo" />
        <div className="ds-auth-name">
          <strong>National Engineering College</strong>
          <span>K.R. Nagar, Kovilpatti</span>
        </div>
      </div>
      <main className="ds-auth-main">
        <div className="ds-auth-form">
          <img src={seal} alt="" className="ds-auth-seal" />
          <h1 className="ds-title">{title}</h1>
          {intro && <p className="ds-auth-intro">{intro}</p>}
          {children}
        </div>
      </main>
    </div>
  );
}

export function PasswordField({ label, hint, ...props }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  return (
    <div className="ds-field">
      <label className="ds-label" htmlFor={id}>{label}</label>
      <div className="ds-password">
        <Input id={id} type={visible ? 'text' : 'password'} required aria-describedby={hint ? `${id}-hint` : undefined} {...props} />
        <Button size="sm" aria-pressed={visible} aria-label={`Show ${label.toLowerCase()}`} onClick={() => setVisible(!visible)}>
          {visible ? 'Hide' : 'Show'}
        </Button>
      </div>
      {hint && <p id={`${id}-hint`} className="ds-field-hint">{hint}</p>}
    </div>
  );
}

// A page that cannot be shown. Children are the ways on.
export function StatusPage({ icon, title, text, children }) {
  return (
    <main className="ds ds-status-page">
      <Icon name={icon} size={40} />
      <h1 className="ds-title">{title}</h1>
      {text && <p>{text}</p>}
      <div className="ds-row ds-empty-actions">{children}</div>
    </main>
  );
}
