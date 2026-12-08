
import { useState } from 'react'
import {
  ArrowLeft,
  Mail,
  LockKeyhole,
  CheckCircle,
  AlertCircle,
  Loader2,
} from 'lucide-react'

function ForgotPassword({ onBack }) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    setMessage('')
    setError('')
    setSuccess(false)

    if (!email.trim()) {
      setError('Please enter your registered email address.')
      return
    }

    try {
      setLoading(true)

      const response = await fetch(
        'https://global-trade-hub-4amd.onrender.com/api/auth/forgot-password',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to send reset email.')
      }

      setSuccess(true)
      setMessage(
        data.message ||
          'If your account exists, a password reset link has been sent.'
      )
    } catch (err) {
      console.error('Forgot Password Error:', err)

      setError(
        err.message ||
          'Unable to connect to the server. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 sm:p-10">

        {/* Back to Login */}
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8 transition"
        >
          <ArrowLeft size={19} />
          Back to Login
        </button>

        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-6">
          <LockKeyhole size={30} className="text-blue-600" />
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Forgot Password?
          </h1>

          <p className="text-gray-500 mt-3 leading-relaxed">
            Don't worry! Enter your registered email address
            and we'll send you a link to reset your password.
          </p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="flex gap-3 items-start bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl mb-6">
            <CheckCircle size={21} className="shrink-0 mt-0.5" />
            <p className="text-sm">{message}</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="flex gap-3 items-start bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6">
            <AlertCircle size={21} className="shrink-0 mt-0.5" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Registered Email Address
            </label>

            <div className="relative">
              <Mail
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                disabled={loading}
                className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition disabled:bg-gray-100"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition shadow-lg shadow-blue-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Sending Reset Link...
              </>
            ) : (
              'Send Reset Link'
            )}
          </button>

        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-400 mt-8">
          Global Trade Hub © 2026
        </p>

      </div>
    </div>
  )
}

export default ForgotPassword
