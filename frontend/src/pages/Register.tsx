import { Eye, EyeOff, LockKeyhole, Mail, User } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import LoadingSpinner from '../components/LoadingSpinner'
import { useAuth } from '../context/AuthContext'
import { registerUser } from '../services/api'

export default function Register() {
  const { user, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ full_name: '', username: '', email: '', password: '', confirm: '' })
  const [visible, setVisible] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (authLoading) return <LoadingSpinner label="Checking session" />
  if (user) return <Navigate to="/dashboard" replace />

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    if (form.full_name.trim().length < 2 || form.full_name.trim().length > 100) return setError('Full name must be 2–100 characters.')
    if (!/^[a-zA-Z0-9_]{3,50}$/.test(form.username)) return setError('Username must be 3–50 characters using letters, numbers or underscores.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Enter a valid email address.')
    if (form.password.length < 12 || form.password.length > 128) return setError('Password must be 12–128 characters.')
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    setLoading(true)
    try {
      await registerUser({ full_name: form.full_name.trim(), username: form.username, email: form.email.trim(), password: form.password })
      navigate('/login', { replace: true, state: { registered: true } })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  const set = (name: keyof typeof form, value: string) => setForm(v => ({ ...v, [name]: value }))

  return (
    <main className="auth-page">
      <Link className="brand auth-brand" to="/"><span className="brand-mark">S</span><span>SENTINEL <b>AI</b></span></Link>
      <section className="auth-card register-card">
        <div className="auth-heading"><span>CREATE ACCOUNT</span><h1>Join the platform</h1><p>Set up secure access to the investigation workspace.</p></div>
        {error && <div className="form-error" role="alert">{error}</div>}
        <form onSubmit={submit}>
          <label>Full name<div className="input-wrap"><User size={17} /><input value={form.full_name} onChange={e => set('full_name', e.target.value)} required minLength={2} maxLength={100} autoComplete="name" /></div></label>
          <label>Username<div className="input-wrap"><User size={17} /><input value={form.username} onChange={e => set('username', e.target.value)} required minLength={3} maxLength={50} pattern="[a-zA-Z0-9_]+" autoComplete="username" /></div></label>
          <label>Email address<div className="input-wrap"><Mail size={17} /><input type="email" value={form.email} onChange={e => set('email', e.target.value)} required autoComplete="email" /></div></label>
          <label>Password<div className="input-wrap"><LockKeyhole size={17} /><input type={visible ? 'text' : 'password'} value={form.password} onChange={e => set('password', e.target.value)} required minLength={12} maxLength={128} autoComplete="new-password" /><button type="button" onClick={() => setVisible(v => !v)} aria-label={visible ? 'Hide passwords' : 'Show passwords'}>{visible ? <EyeOff /> : <Eye />}</button></div></label>
          <label>Confirm password<div className="input-wrap"><LockKeyhole size={17} /><input type={visible ? 'text' : 'password'} value={form.confirm} onChange={e => set('confirm', e.target.value)} required minLength={12} maxLength={128} autoComplete="new-password" /></div></label>
          <button className="button auth-submit" type="submit" disabled={loading}>{loading ? 'Creating account…' : 'Create account'}</button>
        </form>
        <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
      </section>
    </main>
  )
}
