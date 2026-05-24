import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/users/register`, form)
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Register failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.left}>
        <div style={styles.brand}>
          <span style={styles.brandIcon}>✦</span>
          <span style={styles.brandName}>Inkwell</span>
        </div>
        <div style={styles.tagline}>
          <h1 style={styles.heroText}>Join the<br />community.</h1>
          <p style={styles.heroSub}>Your story starts here.</p>
        </div>
        <div style={styles.dots}>
          {[...Array(12)].map((_, i) => (
            <div key={i} style={{
              ...styles.dot,
              opacity: Math.random() * 0.5 + 0.1,
              transform: `scale(${Math.random() * 1.5 + 0.5})`
            }} />
          ))}
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.card}>
          <h2 style={styles.title}>Create account</h2>
          <p style={styles.subtitle}>Start sharing your thoughts today</p>

          {error && <div style={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.field}>
              <label style={styles.label}>Username</label>
              <input
                type="text" name="username"
                placeholder="yourname"
                value={form.username} onChange={handleChange}
                style={styles.input} required
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Email</label>
              <input
                type="email" name="email"
                placeholder="you@example.com"
                value={form.email} onChange={handleChange}
                style={styles.input} required
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Password</label>
              <input
                type="password" name="password"
                placeholder="••••••••"
                value={form.password} onChange={handleChange}
                style={styles.input} required
              />
            </div>
            <button type="submit" disabled={loading} style={styles.btn}>
              {loading ? 'Creating account...' : 'Get Started →'}
            </button>
          </form>

          <p style={styles.switch}>
            Already have an account?{' '}
            <Link to="/login" style={styles.link}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: { display: 'flex', minHeight: '100vh', fontFamily: "'Georgia', serif" },
  left: {
    flex: 1, background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    padding: '48px', position: 'relative', overflow: 'hidden',
  },
  brand: { display: 'flex', alignItems: 'center', gap: '10px' },
  brandIcon: { color: '#e2b96f', fontSize: '24px' },
  brandName: { color: '#fff', fontSize: '22px', fontWeight: 'bold', letterSpacing: '2px' },
  tagline: { zIndex: 1 },
  heroText: { color: '#fff', fontSize: '52px', fontWeight: 'bold', lineHeight: 1.15, margin: '0 0 16px 0' },
  heroSub: { color: '#e2b96f', fontSize: '18px', margin: 0, letterSpacing: '2px' },
  dots: {
    display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px', position: 'absolute', bottom: '48px', right: '48px',
  },
  dot: { width: '8px', height: '8px', borderRadius: '50%', background: '#e2b96f' },
  right: {
    width: '480px', display: 'flex', alignItems: 'center',
    justifyContent: 'center', background: '#fafaf8', padding: '48px',
  },
  card: { width: '100%', maxWidth: '360px' },
  title: { fontSize: '32px', fontWeight: 'bold', color: '#1a1a2e', margin: '0 0 8px 0' },
  subtitle: { color: '#888', fontSize: '15px', margin: '0 0 32px 0' },
  error: {
    background: '#fff0f0', border: '1px solid #ffcdd2', color: '#c62828',
    padding: '12px 16px', borderRadius: '8px', fontSize: '14px', marginBottom: '20px',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  field: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '13px', fontWeight: '600', color: '#444', letterSpacing: '0.5px' },
  input: {
    border: '2px solid #e8e8e8', borderRadius: '10px', padding: '12px 16px',
    fontSize: '15px', outline: 'none', background: '#fff',
    color: '#1a1a2e', fontFamily: 'inherit',
  },
  btn: {
    background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
    color: '#fff', border: 'none', borderRadius: '10px',
    padding: '14px', fontSize: '16px', fontWeight: 'bold',
    cursor: 'pointer', marginTop: '8px', letterSpacing: '0.5px',
  },
  switch: { textAlign: 'center', marginTop: '24px', color: '#888', fontSize: '14px' },
  link: { color: '#0f3460', fontWeight: 'bold', textDecoration: 'none' },
}