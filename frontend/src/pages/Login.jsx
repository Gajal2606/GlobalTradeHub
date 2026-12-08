
import { useState } from 'react'
import {
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  LogIn,
  ArrowLeft,
  Loader2,
  AlertCircle,
  CheckCircle,
  KeyRound,
} from 'lucide-react'

function Login({ onBack, onLoginSuccess, onForgotPassword }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    setMessage('')
    setMessageType('')
    setLoading(true)

    try {
      
          const response = await fetch('https://global-trade-hub-4amd.onrender.com/api/auth/login', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              email: email.trim(),
              password: password,
            }),
          });

  

      const responseText = await response.text()

      let data

      try {
        data = JSON.parse(responseText)
      } catch {
        throw new Error(
          `Server returned unexpected response (HTTP ${response.status}). Check backend routes.`
        )
      }

      if (!response.ok) {
        setMessage(data.message || 'Login failed. Please try again.')
        setMessageType('error')
        return
      }

      if (!data.token || !data.user) {
        throw new Error('Invalid login response from server.')
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      setMessage('Login successful! Redirecting to dashboard...')
      setMessageType('success')

      if (onLoginSuccess) {
        onLoginSuccess(data.user)
      }
    } catch (error) {
      console.error('Login error:', error)
      setMessage(error.message || 'Unable to connect to server.')
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition'

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-white p-8 md:p-10">

        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-700 font-medium mb-8 transition"
        >
          <ArrowLeft size={18} />
          Back to Home
        </button>

        {/* Logo */}
        <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
          <KeyRound size={30} className="text-blue-700" />
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-extrabold text-slate-900">
          Welcome Back!
        </h1>

        <p className="text-slate-500 mt-2 mb-8">
          Log in to your Global Trade Hub account and continue growing your business.
        </p>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block font-semibold text-sm text-slate-700 mb-2">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`${inputClass} pl-12`}
                autoComplete="email"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="font-semibold text-sm text-slate-700">
                Password
              </label>

              <button
                type="button"
                onClick={onForgotPassword}
                className="text-sm text-blue-700 font-semibold hover:text-blue-900 hover:underline transition"
              >
                Forgot Password?
              </button>
            </div>

            <div className="relative">
              <LockKeyhole
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={`${inputClass} pl-12 pr-12`}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-700"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          {/* Messages */}
          {message && (
            <div
              className={`flex items-start gap-2 rounded-xl p-3 text-sm ${
                messageType === 'success'
                  ? 'bg-green-50 text-green-700'
                  : 'bg-red-50 text-red-700'
              }`}
            >
              {messageType === 'success' ? (
                <CheckCircle size={19} className="shrink-0 mt-0.5" />
              ) : (
                <AlertCircle size={19} className="shrink-0 mt-0.5" />
              )}

              <span>{message}</span>
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-200 transition disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Logging in...
              </>
            ) : (
              <>
                <LogIn size={20} />
                Login to Account
              </>
            )}
          </button>

        </form>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500">
            Secure access to your global business network.
          </p>

          <p className="text-xs text-slate-400 mt-3">
            © 2026 Global Trade Hub
          </p>
        </div>

      </div>
    </div>
  )
}

export default Login
