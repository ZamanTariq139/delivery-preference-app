import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/api'
import useStore from '../store/useStore'
import deliveryBg from "../assets/delivery-bg.jpg"

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const setToken = useStore((state) => state.setToken)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const data = await login(email, password)
      setToken(data.token)
      navigate('/delivery')
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed')
    }
  }

  return (
    <main className="h-screen flex overflow-hidden">
      <div className="hidden lg:flex lg:w-2/5">
        {/* <h2 className="text-3xl font-semibold text-slate-100 mt-8 mb-3">
          Fast & Reliable Delivery
        </h2>
        <p className="text-slate-300 text-lg leading-relaxed">
          Choose your preferred delivery method and get your orders exactly when and where you want them.
        </p> */}
        {/* </div> */}
        <img
          src={deliveryBg}
          alt="Delivery BG"
          className="w-full object-cover"
        />
      </div>

      <div className="w-full lg:w-3/5 flex items-center justify-center bg-slate-50 px-8 py-12">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-slate-800 mb-2">Welcome back</h1>
            <p className="text-slate-500">Please enter your credentials to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent transition-all"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent transition-all"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-slate-800 text-white py-3 px-4 rounded-lg hover:bg-slate-700 transition-all font-medium shadow-sm"
            >
              Sign In
            </button>
          </form>

          <p className="text-center text-slate-500 text-sm mt-8">
            Demo Creds:
            <br />
            test@demo.com
            <br />
            password123
          </p>
        </div>
      </div>
    </main>
  )
}

export default Login
