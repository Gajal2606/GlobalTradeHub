
import { useState } from 'react'

function Login({ onBack, onLoginSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(
        'http://127.0.0.1:5000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        }
      )

      // Read response as text first
      const responseText = await response.text()

      // Safely parse JSON
      let data
      try {
        data = JSON.parse(responseText)
      } catch {
        throw new Error(
          `Server returned unexpected response (HTTP ${response.status}). Check backend routes.`
        )
      }

      if (!response.ok) {
        setMessage(data.message || 'Login failed')
        return
      }

      // Store login details
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      setMessage('Login successful!')

      if (onLoginSuccess) {
        onLoginSuccess(data.user)
      }
    } catch (error) {
      console.error('Login error:', error)
      setMessage(error.message || 'Unable to connect to server.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 md:p-10">
        <button
          type="button"
          onClick={onBack}
          className="text-blue-700 font-medium hover:underline mb-6"
        >
          ← Back to Home
        </button>

        <h1 className="text-3xl font-bold text-slate-900">
          Welcome Back
        </h1>

        <p className="text-slate-500 mt-2 mb-8">
          Log in to your Global Trade Hub account.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-medium mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className={inputClass}
              required
            />
          </div>

          {message && (
            <div className="rounded-lg bg-blue-50 text-blue-800 p-3">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Secure access to your global business network.
        </p>
      </div>
    </div>
  )
}

export default Login
