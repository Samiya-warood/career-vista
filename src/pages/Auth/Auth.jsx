import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { LogIn, UserPlus, ShieldCheck, Compass, Sparkles, BookMarked, ClipboardList, Eye, EyeOff } from 'lucide-react'
import Logo from '../../components/Logo/Logo'
import { useUser } from '../../context/UserContext'
import { useToast } from '../../components/Toast/Toast'
import guidance from '../../data/guidance.json'
import './Auth.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const EMPTY_LOGIN = { email: '', password: '' }
const EMPTY_SIGNUP = { name: '', email: '', password: '', type: 'student' }

const HIGHLIGHTS = [
  { icon: Compass, title: 'Personalized guidance', text: 'Recommendations built from your own answers.' },
  { icon: ClipboardList, title: 'Interest quiz', text: 'Twelve questions, scored instantly in your browser.' },
  { icon: BookMarked, title: 'Career bank', text: '27 detailed profiles with salary and entry routes.' },
  { icon: Sparkles, title: 'Saved for you', text: 'Bookmarks, notes and results kept on this device.' },
]

export default function Auth() {
  const [mode, setMode] = useState('login')
  const [loginForm, setLoginForm] = useState(EMPTY_LOGIN)
  const [signupForm, setSignupForm] = useState(EMPTY_SIGNUP)
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)

  const { isSignedIn, login, signup } = useUser()
  const { notify } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const redirectTo = location.state?.from?.pathname || '/'

  if (isSignedIn) return <Navigate to={redirectTo} replace />

  const isLogin = mode === 'login'

  function switchMode(next) {
    setMode(next)
    setErrors({})
    setShowPassword(false)
  }

  function validateLogin() {
    const next = {}
    if (!loginForm.email.trim()) next.email = 'Email is required'
    else if (!EMAIL_PATTERN.test(loginForm.email)) next.email = 'Enter a valid email address'
    if (!loginForm.password) next.password = 'Password is required'
    else if (loginForm.password.length < 8) next.password = 'Use at least 8 characters'
    return next
  }

  function validateSignup() {
    const next = {}
    if (!signupForm.name.trim()) next.name = 'Name is required'
    else if (signupForm.name.trim().length < 2) next.name = 'Enter your full name'
    if (!signupForm.email.trim()) next.email = 'Email is required'
    else if (!EMAIL_PATTERN.test(signupForm.email)) next.email = 'Enter a valid email address'
    if (!signupForm.password) next.password = 'Password is required'
    else if (signupForm.password.length < 8) next.password = 'Use at least 8 characters'
    if (!signupForm.type) next.type = 'Choose a category'
    return next
  }

  function onSubmit(event) {
    event.preventDefault()

    if (isLogin) {
      const found = validateLogin()
      setErrors(found)
      if (Object.keys(found).length) return
      const record = login({ email: loginForm.email })
      notify('Welcome back, ' + record.name, { tone: 'success', description: 'You are signed in on this device.' })
    } else {
      const found = validateSignup()
      setErrors(found)
      if (Object.keys(found).length) return
      const record = signup({ name: signupForm.name, email: signupForm.email, type: signupForm.type })
      notify('Account created for ' + record.name, {
        tone: 'success',
        description: 'Your profile is saved in this browser only.',
      })
    }

    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="auth-page">
      <aside className="auth-brand">
        <div className="auth-brand-inner">
          <Logo variant="light" size="xl" layout="stacked" asLink={false} />

          <div className="auth-brand-copy">
            <h1>
              Discover Your Path.
              <span>Build Your Future.</span>
            </h1>
            <p>
              Sign in to explore careers, take the interest quiz, and keep your bookmarks, notes and results together
              in one place.
            </p>
          </div>

          <ul className="auth-highlights">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.title}>
                  <span>
                    <Icon size={17} strokeWidth={1.9} />
                  </span>
                  <div>
                    <strong>{item.title}</strong>
                    <small>{item.text}</small>
                  </div>
                </li>
              )
            })}
          </ul>

          <p className="auth-brand-foot">&copy; 2026 Career Vista. Your Guide to the Right Career.</p>
        </div>
      </aside>

      <main className="auth-panel" id="main-content">
        <div className="auth-card">
          <div className="auth-card-head">
            <Logo variant="dark" size="md" asLink={false} />
          </div>

          <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              role="tab"
              aria-selected={isLogin}
              className={isLogin ? 'is-active' : ''}
              onClick={() => switchMode('login')}
            >
              <LogIn size={15} />
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isLogin}
              className={!isLogin ? 'is-active' : ''}
              onClick={() => switchMode('signup')}
            >
              <UserPlus size={15} />
              Sign up
            </button>
          </div>

          <h2 className="auth-title">
            {isLogin ? (
              <>
                Your Career <span className="auth-title-accent">Starts Here</span>
              </>
            ) : (
              <>
                Create your <span className="auth-title-accent">Career Vista</span>
              </>
            )}
          </h2>
          <p className="auth-subtitle">
            {isLogin
              ? 'Sign in to continue to your dashboard.'
              : 'Set up a local profile so your progress stays with you on this device.'}
          </p>

          <form className="auth-form" onSubmit={onSubmit} noValidate>
            {!isLogin && (
              <div className="field">
                <label htmlFor="auth-name">
                  Full name <span className="req">*</span>
                </label>
                <input
                  id="auth-name"
                  className={`input ${errors.name ? 'invalid' : ''}`}
                  value={signupForm.name}
                  onChange={(event) => setSignupForm({ ...signupForm, name: event.target.value })}
                  placeholder="Ayesha Khan"
                  autoComplete="name"
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>
            )}

            <div className="field">
              <label htmlFor="auth-email">
                Email <span className="req">*</span>
              </label>
              <input
                id="auth-email"
                type="email"
                className={`input ${errors.email ? 'invalid' : ''}`}
                value={isLogin ? loginForm.email : signupForm.email}
                onChange={(event) =>
                  isLogin
                    ? setLoginForm({ ...loginForm, email: event.target.value })
                    : setSignupForm({ ...signupForm, email: event.target.value })
                }
                placeholder="you@example.com"
                autoComplete="email"
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="field">
              <label htmlFor="auth-password">
                Password <span className="req">*</span>
              </label>
              <div className="auth-password">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`input ${errors.password ? 'invalid' : ''}`}
                  value={isLogin ? loginForm.password : signupForm.password}
                  onChange={(event) =>
                    isLogin
                      ? setLoginForm({ ...loginForm, password: event.target.value })
                      : setSignupForm({ ...signupForm, password: event.target.value })
                  }
                  placeholder="At least 8 characters"
                  autoComplete={isLogin ? 'current-password' : 'new-password'}
                />
                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>

            {!isLogin && (
              <div className="field">
                <label htmlFor="auth-type">
                  I am a <span className="req">*</span>
                </label>
                <select
                  id="auth-type"
                  className={`select ${errors.type ? 'invalid' : ''}`}
                  value={signupForm.type}
                  onChange={(event) => setSignupForm({ ...signupForm, type: event.target.value })}
                >
                  {guidance.userTypes.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.title} ({type.subtitle})
                    </option>
                  ))}
                </select>
                {errors.type && <span className="field-error">{errors.type}</span>}
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-lg btn-block">
              {isLogin ? 'Login' : 'Create Account'}
            </button>
          </form>

          <p className="auth-switch">
            {isLogin ? 'New to Career Vista?' : 'Already have an account?'}{' '}
            <button type="button" onClick={() => switchMode(isLogin ? 'signup' : 'login')}>
              {isLogin ? 'Create an account' : 'Login instead'}
            </button>
          </p>

          <div className="auth-trust">
            <p className="auth-trust-lead">
              Join <strong>10,000+</strong> people. Start your learning journey today.
            </p>
            <span className="auth-trust-badge">
              <ShieldCheck size={14} />
              100% Secure &amp; Trusted Platform
            </span>
          </div>
        </div>
      </main>
    </div>
  )
}
