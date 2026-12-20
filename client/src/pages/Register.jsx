import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../store.jsx';

export default function Register() {
  const { register } = useShop();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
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
        <h1>Create an account</h1>
        <p className="muted">It takes one step and keeps your orders in one place.</p>
        <form onSubmit={submit}>
          <label>Name<input value={form.name} onChange={set('name')} required autoComplete="name" /></label>
          <label>Email<input type="email" value={form.email} onChange={set('email')} required autoComplete="email" /></label>
          <label>Password<input type="password" value={form.password} onChange={set('password')} required minLength={6} autoComplete="new-password" /></label>
          {error ? <div className="notice error">{error}</div> : null}
          <button className="btn btn-primary btn-block" disabled={busy}>{busy ? 'Creating…' : 'Create account'}</button>
        </form>
        <p className="muted small">Already have one? <Link className="link" to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
