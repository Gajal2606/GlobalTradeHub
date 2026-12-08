
import { useState } from 'react'
import {
  ArrowLeft,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Loader2,
} from 'lucide-react'

function ResetPassword({ token, onBack }) {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    setMessage('')
    setError('')
    setSuccess(false)

    if (!password || !confirmPassword) {
      setError('Please fill in both password fields.')
      return
    }

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (!token) {
      setError('Invalid reset link. Please request a new reset email.')
      return
    }

    try {
      setLoading(true)

      const response = await fetch(
        `https://global-trade-hub-4amd.onrender.com/api/auth/reset-password/${encodeURIComponent(token)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ password }),
        }
      )

      // Read response as text first to avoid empty JSON errors
      const responseText = await response.text()

      let data = {}

      if (responseText.trim()) {
        try {
          data = JSON.parse(responseText)
        } catch {
          throw new Error('Server returned an invalid response. Please check the backend.')
        }
      }

      if (!response.ok) {
        throw new Error(
          data.message || `Password reset failed (HTTP ${response.status}).`
        )
      }

      if (!responseText.trim()) {
        throw new Error('Server returned an empty response. Please check the backend reset route.')
      }

      setSuccess(true)
      setMessage(
        data.message || 'Password reset successful. You can now log in.'
      )

      setPassword('')
      setConfirmPassword('')
    } catch (err) {
      console.error('Reset Password Error:', err)
      setError(err.message || 'Unable to reset password. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 sm:p-10">

        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8 transition"
        >
          <ArrowLeft size={19} />
          Back to Login
        </button>

        <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-6">
          <LockKeyhole size={30} className="text-blue-600" />
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Reset Password
          </h1>

          <p className="text-gray-500 mt-3 leading-relaxed">
            Create a new password for your Global Trade Hub account.
          </p>
        </div>

        {success && (
          <div className="flex gap-3 items-start bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl mb-6">
            <CheckCircle size={21} className="shrink-0 mt-0.5" />
            <p className="text-sm">{message}</p>
          </div>
        )}

        {error && (
          <div className="flex gap-3 items-start bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6">
            <AlertCircle size={21} className="shrink-0 mt-0.5" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              New Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                minLength={8}
                required
                disabled={loading || success}
                className="w-full px-4 py-3.5 pr-12 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Confirm New Password
            </label>

            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                minLength={8}
                required
                disabled={loading || success}
                className="w-full px-4 py-3.5 pr-12 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition shadow-lg shadow-blue-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Updating Password...
              </>
            ) : success ? (
              'Password Updated'
            ) : (
              'Reset Password'
            )}
          </button>

        </form>

        {success && (
          <button
            type="button"
            onClick={onBack}
            className="w-full mt-4 text-blue-600 font-semibold hover:underline"
          >
            Go to Login
          </button>
        )}

        <p className="text-center text-sm text-gray-400 mt-8">
          Global Trade Hub © 2026
        </p>

      </div>
    </div>
  )
}

export default ResetPassword
