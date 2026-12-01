
import { useState } from 'react'

function BusinessProfile({ onBack }) {
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const profileKey = `businessProfile_${user._id || user.id || user.email || 'user'}`

  const savedProfile = JSON.parse(localStorage.getItem(profileKey) || '{}')

  const [formData, setFormData] = useState({
    businessName: savedProfile.businessName || '',
    role: user.role || savedProfile.role || '',
    email: user.email || savedProfile.email || '',
    country: savedProfile.country || '',
    phone: savedProfile.phone || '',
    description: savedProfile.description || '',
  })

  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setMessage('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    localStorage.setItem(profileKey, JSON.stringify(formData))
    setMessage('Business profile saved successfully!')
  }

  const completionFields = [
    formData.businessName,
    formData.country,
    formData.phone,
    formData.description,
  ]

  const completedFields = completionFields.filter(
    (field) => field.trim() !== ''
  ).length

  const completionPercentage = Math.round(
    (completedFields / completionFields.length) * 100
  )

  const initials = formData.businessName
    ? formData.businessName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('')
    : 'BH'

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="bg-white border-b px-6 md:px-12 py-5 flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-2xl font-bold text-blue-700">
          GlobalTrade<span className="text-slate-800">Hub</span>
        </h1>

        <button
          onClick={onBack}
          className="px-5 py-2 border border-blue-700 text-blue-700 rounded-lg hover:bg-blue-50 transition"
        >
          ← Dashboard
        </button>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="mb-8">
          <p className="text-blue-700 font-semibold tracking-wide">
            BUSINESS SETTINGS
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-2">
            Business Profile
          </h2>

          <p className="text-slate-500 mt-3 max-w-2xl">
            Build credibility, showcase your business and help other businesses
            learn more about you.
          </p>
        </div>

        {/* Profile Overview */}
        <div className="bg-slate-900 rounded-2xl p-8 text-white mb-8">

          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">

            <div className="w-24 h-24 rounded-2xl bg-blue-600 flex items-center justify-center text-3xl font-bold shadow-lg">
              {initials}
            </div>

            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold">
                {formData.businessName || 'Your Business Name'}
              </h3>

              <p className="text-slate-300 mt-2">
                {formData.role || 'Business Member'}
              </p>

              <p className="text-slate-400 mt-2">
                {formData.country || 'Country not added'}
              </p>
            </div>

            <div className="bg-slate-800 rounded-xl p-4 w-full md:w-56">
              <p className="text-sm text-slate-400">
                Profile completion
              </p>

              <p className="text-2xl font-bold mt-2">
                {completionPercentage}%
              </p>

              <div className="w-full bg-slate-700 rounded-full h-2 mt-3">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>

          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-10">

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-slate-800">
              Business Information
            </h3>

            <p className="text-slate-500 mt-2">
              Fill in the details below to complete your business profile.
            </p>
          </div>

          {message && (
            <div className="bg-green-50 text-green-700 border border-green-200 p-4 rounded-xl mb-6">
              ✓ {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Business Name */}
            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                Business Name *
              </label>

              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                placeholder="Enter your business name"
                required
                className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Role and Email */}
            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  Business Role
                </label>

                <input
                  type="text"
                  value={formData.role}
                  readOnly
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 bg-slate-100 text-slate-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={formData.email}
                  readOnly
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 bg-slate-100 text-slate-600"
                />
              </div>

            </div>

            {/* Country and Phone */}
            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  Country *
                </label>

                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="Enter your country"
                  required
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

            </div>

            {/* Description */}
            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                Business Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your business, products, services and experience..."
                rows={5}
                className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-y"
              />

              <p className="text-sm text-slate-400 mt-2">
                Tell other businesses what your company offers.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">

              <button
                type="submit"
                className="flex-1 bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition"
              >
                Save Business Profile
              </button>

              <button
                type="button"
                onClick={onBack}
                className="px-8 py-3 border border-slate-300 rounded-xl hover:bg-slate-50 transition"
              >
                Back to Dashboard
              </button>

            </div>

          </form>
        </div>

        {/* Tips */}
        <div className="mt-8 bg-blue-50 border border-blue-100 rounded-2xl p-6">
          <h3 className="font-bold text-blue-800">
            Tips for a strong business profile
          </h3>

          <ul className="text-blue-700 mt-3 space-y-2">
            <li>• Use your official business name.</li>
            <li>• Add your country and contact details.</li>
            <li>• Clearly describe your products and services.</li>
            <li>• Complete all fields to improve your profile completion.</li>
          </ul>
        </div>

      </div>

      {/* Footer */}
      <footer className="text-center py-8 text-slate-500">
        © 2026 Global Trade Hub. All rights reserved.
      </footer>

    </div>
  )
}

export default BusinessProfile
