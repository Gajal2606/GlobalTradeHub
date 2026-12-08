
import { useState } from 'react'
import {
  Building2,
  Globe,
  Mail,
  Phone,
  BriefcaseBusiness,
  FileText,
  ArrowLeft,
  Save,
  CheckCircle2,
  Sparkles,
  MapPin,
  ShieldCheck,
} from 'lucide-react'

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
      <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-4 flex items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-700 flex items-center justify-center shadow-md shadow-blue-200">
              <Globe className="text-white" size={24} />
            </div>

            <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-blue-700">
              GlobalTrade<span className="text-slate-800">Hub</span>
            </h1>
          </div>

          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition"
          >
            <ArrowLeft size={17} />
            <span className="hidden sm:inline">Dashboard</span>
          </button>

        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-5 md:px-8 py-10 md:py-14">

        {/* Page Heading */}
        <div className="mb-9">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-xs font-bold tracking-widest mb-4">
            <Sparkles size={15} />
            BUSINESS SETTINGS
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Business Profile
          </h2>

          <p className="text-slate-500 mt-3 max-w-2xl leading-relaxed">
            Create your business identity, share your company information and
            build trust with buyers and sellers across the global marketplace.
          </p>
        </div>

        {/* Profile Overview */}
        <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 rounded-3xl p-7 md:p-10 mb-8 shadow-xl">

          <div className="absolute -right-16 -top-20 w-72 h-72 rounded-full bg-blue-400/10 blur-2xl" />
          <div className="absolute right-32 bottom-[-100px] w-64 h-64 rounded-full bg-cyan-300/10 blur-2xl" />

          <div className="relative flex flex-col lg:flex-row items-center lg:items-start gap-7">

            <div className="w-24 h-24 shrink-0 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-3xl font-extrabold text-white shadow-lg backdrop-blur">
              {initials}
            </div>

            <div className="flex-1 text-center lg:text-left min-w-0">
              <p className="text-blue-200 text-xs font-bold tracking-widest uppercase mb-2">
                Your Business Identity
              </p>

              <h3 className="text-2xl md:text-3xl font-bold text-white break-words">
                {formData.businessName || 'Your Business Name'}
              </h3>

              <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 mt-4 text-sm text-blue-100">

                <span className="flex items-center justify-center gap-2">
                  <BriefcaseBusiness size={16} />
                  {formData.role || 'Business Member'}
                </span>

                <span className="flex items-center justify-center gap-2">
                  <MapPin size={16} />
                  {formData.country || 'Country not added'}
                </span>

              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2 mt-5 text-xs text-blue-200">
                <ShieldCheck size={16} />
                Business profile overview
              </div>
            </div>

            {/* Completion */}
            <div className="w-full lg:w-64 bg-white/10 border border-white/15 rounded-2xl p-5 backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-blue-100">
                  Profile completion
                </p>

                <span className="text-2xl font-extrabold text-white">
                  {completionPercentage}%
                </span>
              </div>

              <div className="w-full bg-white/20 rounded-full h-2.5 mt-4 overflow-hidden">
                <div
                  className="bg-cyan-300 h-full rounded-full transition-all duration-500"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>

              <p className="text-xs text-blue-200 mt-3">
                {completedFields} of 4 profile fields completed
              </p>
            </div>

          </div>
        </div>

        {/* Main Form */}
        <div className="grid lg:grid-cols-3 gap-8 items-start">

          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-9">

            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-100">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                <Building2 size={23} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Business Information
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Update your company details below.
                </p>
              </div>
            </div>

            {message && (
              <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl mb-6">
                <CheckCircle2 size={21} />
                <span className="font-medium text-sm">{message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Business Name */}
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                  <Building2 size={16} className="text-blue-600" />
                  Business Name <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  placeholder="Enter your business name"
                  required
                  className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3.5 text-slate-800 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500"
                />
              </div>

              {/* Role and Email */}
              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                    <BriefcaseBusiness size={16} className="text-blue-600" />
                    Business Role
                  </label>

                  <input
                    type="text"
                    value={formData.role}
                    readOnly
                    className="w-full border border-slate-200 bg-slate-100 rounded-xl px-4 py-3.5 text-slate-600 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                    <Mail size={16} className="text-blue-600" />
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={formData.email}
                    readOnly
                    className="w-full border border-slate-200 bg-slate-100 rounded-xl px-4 py-3.5 text-slate-600 cursor-not-allowed"
                  />
                </div>

              </div>

              {/* Country and Phone */}
              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                    <Globe size={16} className="text-blue-600" />
                    Country <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="Enter your country"
                    required
                    className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3.5 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                    <Phone size={16} className="text-blue-600" />
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3.5 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500"
                  />
                </div>

              </div>

              {/* Description */}
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                  <FileText size={16} className="text-blue-600" />
                  Business Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your business, products, services and experience..."
                  rows={5}
                  className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3.5 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 resize-y"
                />

                <p className="text-xs text-slate-400 mt-2">
                  Help other businesses understand what your company offers.
                </p>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-100">

                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-200 transition hover:-translate-y-0.5"
                >
                  <Save size={19} />
                  Save Business Profile
                </button>

                <button
                  type="button"
                  onClick={onBack}
                  className="px-7 py-3.5 border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition"
                >
                  Back to Dashboard
                </button>

              </div>

            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">

            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                <Sparkles size={23} />
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                Build a Strong Profile
              </h3>

              <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                A complete business profile helps other marketplace members
                understand your company and contact you.
              </p>

              <div className="mt-5 space-y-4">

                {[
                  'Use your official business name.',
                  'Add your country and contact details.',
                  'Clearly describe your products and services.',
                  'Keep your profile information updated.',
                ].map((tip, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-green-600 shrink-0 mt-0.5"
                    />
                    <p className="text-sm text-slate-600">{tip}</p>
                  </div>
                ))}

              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-700 to-indigo-800 rounded-3xl p-6 text-white shadow-lg shadow-blue-200">
              <Globe size={27} className="mb-4 text-blue-200" />

              <h3 className="text-lg font-bold">
                Global Trade Hub
              </h3>

              <p className="text-sm text-blue-100 mt-2 leading-relaxed">
                Connect with businesses, showcase your products and grow your
                reach through the marketplace.
              </p>

              <div className="mt-5 pt-4 border-t border-white/20 text-xs text-blue-200">
                Your business journey starts here.
              </div>
            </div>

          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-10">
        <div className="max-w-7xl mx-auto px-5 py-7 text-center">
          <p className="text-sm text-slate-500">
            © 2026 Global Trade Hub. All rights reserved.
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Connecting businesses. Creating opportunities.
          </p>
        </div>
      </footer>

    </div>
  )
}

export default BusinessProfile
