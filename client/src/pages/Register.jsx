import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLang } from '../i18n.jsx';
import { useShop } from '../store.jsx';

export default function Register() {
  const { t } = useLang();
  const { register } = useShop();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      await register(form.name, form.email, form.password);
      navigate('/account', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className="page narrow">
      <div className="auth-card">
        <h1>{t('auth.create')}</h1>
        <p className="muted">{t('auth.createSub')}</p>
        <form onSubmit={submit}>
          <label>{t('auth.name')}<input value={form.name} onChange={set('name')} required autoComplete="name" /></label>
          <label>{t('auth.email')}<input type="email" value={form.email} onChange={set('email')} required autoComplete="email" /></label>
          <label>{t('auth.password')}<input type="password" value={form.password} onChange={set('password')} required minLength={6} autoComplete="new-password" /></label>
          {error ? <div className="notice error">{error}</div> : null}
          <button className="btn btn-primary btn-block" disabled={busy}>{busy ? t('auth.creating') : t('auth.create')}</button>
        </form>
        <p className="muted small">{t('auth.haveAccount')} <Link className="link" to="/login">{t('auth.signIn')}</Link></p>
      </div>
    </div>
  );
}
