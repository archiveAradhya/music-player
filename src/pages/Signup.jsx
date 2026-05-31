import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { useAuth } from '../context/AuthContext.jsx'

function Signup() {
  const navigate = useNavigate()
  const { authError, signup } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const user = signup({ email, name })
    if (user) navigate('/profile')
  }

  return (
    <div className="mx-auto max-w-xl rounded-lg border border-white/10 bg-white/[0.045] p-6">
      <p className="text-[11px] font-bold uppercase text-orange-200/70">
        Signup
      </p>
      <h1 className="mt-2 text-3xl font-black text-white">Create account</h1>
      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <label className="grid gap-2">
          <span className="text-sm font-bold text-stone-300">Name</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="field-input"
          />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-bold text-stone-300">Email</span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            className="field-input"
          />
        </label>
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-orange-300 to-orange-600 px-5 text-sm font-black text-black transition hover:brightness-110"
        >
          <Icon name="userPlus" className="h-5 w-5" />
          Sign up
        </button>
        {authError ? <p className="text-sm text-rose-200">{authError}</p> : null}
        <p className="text-sm text-stone-400">
          Already have a demo account?{' '}
          <Link to="/login" className="font-bold text-orange-200 hover:text-white">
            Login
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Signup
