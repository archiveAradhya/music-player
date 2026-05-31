import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Logo from '../components/Logo.jsx'
import { useAuth } from '../context/AuthContext.jsx'

function Login() {
  const navigate = useNavigate()
  const { demoLogin, login } = useAuth()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    login({ email, name })
    navigate('/profile')
  }

  const handleDemo = () => {
    demoLogin()
    navigate('/profile')
  }

  return (
    <AuthShell title="Welcome back" eyebrow="Login">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <Field label="Name">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="WaveCloud Listener"
            className="field-input"
          />
        </Field>
        <Field label="Email">
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            type="email"
            className="field-input"
          />
        </Field>
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-black text-black transition hover:bg-orange-100"
        >
          <Icon name="login" className="h-5 w-5" />
          Login
        </button>
        <button
          type="button"
          onClick={handleDemo}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-orange-300/30 bg-orange-400/12 px-5 text-sm font-black text-orange-100 transition hover:bg-orange-400/18"
        >
          Demo Login
        </button>
        <p className="text-center text-sm text-stone-400">
          New here?{' '}
          <Link to="/signup" className="font-bold text-orange-200 hover:text-white">
            Create account
          </Link>
        </p>
      </form>
    </AuthShell>
  )
}

function AuthShell({ children, eyebrow, title }) {
  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_420px]">
      <section className="flex min-h-[520px] flex-col justify-between rounded-lg border border-white/10 bg-gradient-to-br from-orange-500/[0.14] to-white/[0.04] p-7">
        <Logo />
        <div>
          <p className="text-[11px] font-bold uppercase text-orange-200/70">
            WaveCloud Accounts
          </p>
          <h1 className="mt-3 text-4xl font-black text-white sm:text-6xl">
            Your music identity stays local.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-6 text-stone-300">
            This demo uses localStorage only. No backend, no paid APIs, and no
            real authentication server.
          </p>
        </div>
      </section>
      <section className="h-fit rounded-lg border border-white/10 bg-white/[0.045] p-6">
        <p className="text-[11px] font-bold uppercase text-orange-200/70">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-3xl font-black text-white">{title}</h2>
        <div className="mt-6">{children}</div>
      </section>
    </div>
  )
}

function Field({ children, label }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold text-stone-300">{label}</span>
      {children}
    </label>
  )
}

export default Login
