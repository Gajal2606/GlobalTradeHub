
import { useState } from 'react'

function Signup({ onBack }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    companyName: '',
    country: '',
    phone: '',
    role: '',
  })

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || 'Registration failed')
      } else {
        setMessage('Registration successful! You can now log in.')
        setFormData({
          name: '',
          email: '',
          password: '',
          companyName: '',
          country: '',
          phone: '',
          role: '',
        })
      }
    } catch (error) {
      setMessage('Unable to connect to server. Please check if backend is running.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 md:p-10">
        <button
          onClick={onBack}
          className="text-blue-700 font-medium hover:underline mb-6"
        >
          ← Back to Home
        </button>

        <h1 className="text-3xl font-bold text-slate-900">
          Create Your Business Account
        </h1>

        <p className="text-slate-500 mt-2 mb-8">
          Join Global Trade Hub and connect with businesses worldwide.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-medium mb-2">Full Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Email Address</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Password</label>
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              minLength={6}
              className={inputClass}
              required
            />
            <p className="text-xs text-slate-500 mt-1">
              Minimum 6 characters.
            </p>
          </div>

          <div>
            <label className="block font-medium mb-2">Company Name</label>
            <input
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Enter your company name"
              className={inputClass}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block font-medium mb-2">Country</label>
              <input
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="Enter your country"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Phone Number</label>
              <input
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-2">Business Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">Select your business role</option>
              <option value="manufacturer">Manufacturer</option>
              <option value="dealer">Dealer</option>
              <option value="distributor">Distributor</option>
            </select>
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
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          By registering, you agree to use Global Trade Hub responsibly.
        </p>
      </div>
    </div>
  )
}

export default Signup
