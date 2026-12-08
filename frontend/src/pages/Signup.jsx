
import { useState } from 'react'
import {
  Globe,
  User,
  Mail,
  Lock,
  Building2,
  MapPin,
  Phone,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
  Store,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  Factory,
  Truck,
  Package,
} from 'lucide-react'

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
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setSuccess(false)

    if (!formData.role) {
      setMessage('Please select your business role.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(
        'https://global-trade-hub-4amd.onrender.com/api/auth/signup',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || 'Registration failed')
      } else {
        setSuccess(true)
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
      setMessage(
        'Unable to connect to server. Please check if backend is running.'
      )
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100'

  const roles = [
    {
      value: 'buyer',
      title: 'Buyer',
      description: 'Discover and purchase products.',
      Icon: ShoppingBag,
    },
    {
      value: 'seller',
      title: 'Seller',
      description: 'List products and reach buyers.',
      Icon: Store,
    },
    {
      value: 'manufacturer',
      title: 'Manufacturer',
      description: 'Manufacture and supply products.',
      Icon: Factory,
    },
    {
      value: 'dealer',
      title: 'Dealer',
      description: 'Manage product distribution and shipments.',
      Icon: Truck,
    },
    {
      value: 'distributor',
      title: 'Distributor',
      description: 'Distribute products to businesses.',
      Icon: Package,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-slate-200 lg:grid-cols-2">

        {/* Left Branding Section */}
        <div className="relative hidden overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">

          <div className="absolute -right-28 -top-20 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />
          <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-indigo-400/10 blur-3xl" />

          <div className="relative">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <Globe size={27} />
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight">
                GlobalTrade<span className="text-blue-300">Hub</span>
              </h1>
            </div>
          </div>

          <div className="relative my-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-wider text-blue-200">
              <Sparkles size={15} />
              YOUR GLOBAL BUSINESS JOURNEY
            </span>

            <h2 className="mt-7 text-4xl font-extrabold leading-tight xl:text-5xl">
              Connect.
              <br />
              Trade.
              <br />
              <span className="text-blue-300">Grow Globally.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-blue-100/80">
              Join a growing business marketplace where buyers, sellers,
              manufacturers, dealers and distributors connect,
              discover products and build new opportunities.
            </p>

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                  <ShoppingBag size={21} />
                </div>
                <div>
                  <p className="font-bold">Discover Products</p>
                  <p className="text-sm text-blue-200">
                    Explore products across categories.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                  <Store size={21} />
                </div>
                <div>
                  <p className="font-bold">Grow Your Business</p>
                  <p className="text-sm text-blue-200">
                    Showcase products and reach buyers.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                  <ShieldCheck size={21} />
                </div>
                <div>
                  <p className="font-bold">Build Connections</p>
                  <p className="text-sm text-blue-200">
                    Connect through business inquiries.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="relative border-t border-white/15 pt-6 text-sm text-blue-200">
            © 2026 Global Trade Hub. Connecting businesses worldwide.
          </div>
        </div>

        {/* Right Registration Section */}
        <div className="flex flex-col justify-center px-5 py-8 sm:px-10 md:px-14 lg:px-10 xl:px-16">

          {/* Mobile Branding */}
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white">
                <Globe size={22} />
              </div>
              <h1 className="text-xl font-extrabold text-blue-700">
                GlobalTrade<span className="text-slate-800">Hub</span>
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="mb-8 flex w-fit items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-700"
          >
            <ArrowLeft size={17} />
            Back to Home
          </button>

          <div className="mb-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-bold tracking-wider text-blue-700">
              <Sparkles size={14} />
              JOIN OUR MARKETPLACE
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              Create Account
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Register your business and start connecting with opportunities
              around the world.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Full Name <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Email Address <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />

                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputClass}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Password <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />

                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  minLength={6}
                  autoComplete="new-password"
                  className={`${inputClass} pr-12`}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-700"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Minimum 6 characters.
              </p>
            </div>

            {/* Company Name */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Company Name
              </label>

              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />

                <input
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Enter your company name"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Country and Phone */}
            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Country
                </label>

                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />

                  <input
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="Your country"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />

                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone number"
                    className={inputClass}
                  />
                </div>
              </div>

            </div>

            {/* Role Selection */}
            <div>
              <label className="mb-3 block text-sm font-bold text-slate-700">
                Choose Your Business Role <span className="text-red-500">*</span>
              </label>

            
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {roles.map(({ value, title, description, Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      setFormData({ ...formData, role: value })
                      setMessage('')
                    }}
                    className={`rounded-xl border-2 p-4 text-left transition ${
                      formData.role === value
                        ? 'border-blue-600 bg-blue-50 ring-4 ring-blue-100'
                        : 'border-slate-200 bg-white hover:border-blue-300'
                    }`}
                  >
                    <Icon
                      size={23}
                      className={
                        formData.role === value
                          ? 'text-blue-700'
                          : 'text-slate-400'
                      }
                    />

                    <p className="mt-3 font-bold text-slate-800">
                      {title}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {description}
                    </p>
                  </button>
                ))}
              </div>

              {!formData.role && (
                <p className="mt-2 text-xs text-slate-400">
                  Please select your business role.
                </p>
              )}
            </div>

            {/* Feedback */}
            {message && (
              <div
                className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                  success
                    ? 'border-green-200 bg-green-50 text-green-700'
                    : 'border-red-200 bg-red-50 text-red-700'
                }`}
              >
                {success ? (
                  <CheckCircle2 size={20} className="shrink-0" />
                ) : (
                  <AlertCircle size={20} className="shrink-0" />
                )}
                <p>{message}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-700 py-4 font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight size={19} />
                </>
              )}
            </button>

          </form>

          <div className="mt-7 flex items-start justify-center gap-2 border-t border-slate-100 pt-6 text-center">
            <ShieldCheck size={17} className="mt-0.5 shrink-0 text-green-600" />
            <p className="text-xs leading-5 text-slate-400">
              By registering, you agree to use Global Trade Hub responsibly.
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Signup
