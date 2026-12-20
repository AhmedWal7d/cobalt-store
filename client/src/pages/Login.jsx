import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useLang } from '../i18n.jsx';
import { useShop } from '../store.jsx';

export default function Login() {
  const { t } = useLang();
  const { login } = useShop();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      const user = await login(email, password);
      navigate(params.get('next') || (user.role === 'admin' ? '/admin' : '/account'), { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page narrow">
      <div className="auth-card">
        <h1>{t('auth.signIn')}</h1>
        <p className="muted">{t('auth.signInSub')}</p>
        <form onSubmit={submit}>
          <label>{t('auth.email')}<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></label>
          <label>{t('auth.password')}<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></label>
          {error ? <div className="notice error">{error}</div> : null}
          <button className="btn btn-primary btn-block" disabled={busy}>{busy ? t('auth.signingIn') : t('auth.signIn')}</button>
        </form>
        <p className="muted small">{t('auth.noAccount')} <Link className="link" to="/register">{t('auth.create')}</Link></p>
        <p className="muted small">{t('auth.adminHint')}</p>
      </div>
    </div>
  );
}
