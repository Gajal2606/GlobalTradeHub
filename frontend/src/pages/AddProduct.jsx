
import { useState } from 'react'
import {
  ArrowLeft,
  PackagePlus,
  Image as ImageIcon,
  Tag,
  Globe,
  Boxes,
  IndianRupee,
  FileText,
  CheckCircle,
  AlertCircle,
  Loader2,
  Sparkles,
} from 'lucide-react'

function AddProduct({ onBack }) {
  const initialFormData = {
    name: '',
    description: '',
    category: '',
    price: '',
    quantity: '',
    country: '',
    image: '',
  }

  const [formData, setFormData] = useState(initialFormData)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [loading, setLoading] = useState(false)

  const categories = [
    'Textiles',
    'Machinery',
    'Agriculture',
    'Electronics',
    'Fashion',
    'Furniture',
    'Construction',
    'Packaging',
  ]

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    if (message) {
      setMessage('')
      setMessageType('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setMessageType('')

    try {
      const savedUser = localStorage.getItem('user')
      const user = savedUser ? JSON.parse(savedUser) : null
      const sellerId = user?._id || user?.id || user?.email
      const token = localStorage.getItem('token')

      if (!sellerId || !token) {
        throw new Error('Please login before adding a product.')
      }

      if (Number(formData.price) <= 0 || Number(formData.quantity) <= 0) {
        throw new Error('Price and quantity must be greater than zero.')
      }

      const profileKey = `businessProfile_${sellerId}`
      const savedProfile = JSON.parse(
        localStorage.getItem(profileKey) || '{}'
      )

      const sellerName =
        savedProfile.businessName || user.name || 'Business'

      const sellerEmail = user.email || savedProfile.email || ''
      const sellerRole = user.role || ''

      const response = await fetch('http://https://global-trade-hub-4amd.onrender.com/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          quantity: Number(formData.quantity),
          sellerId: String(sellerId),
          sellerName,
          sellerEmail,
          sellerRole,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to add product.')
      }

      setMessage('Product added successfully!')
      setMessageType('success')
      setFormData(initialFormData)
    } catch (error) {
      setMessage(error.message || 'Unable to add product.')
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100'

  const labelClass =
    'mb-2 block text-sm font-semibold text-slate-700'

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white shadow-md shadow-blue-200">
              <Globe size={23} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-blue-700">
                GlobalTrade<span className="text-slate-800">Hub</span>
              </h1>
              <p className="text-xs text-slate-500">
                Global Business Marketplace
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:bg-blue-50 hover:text-blue-700"
          >
            <ArrowLeft size={17} />
            <span>Back</span>
          </button>

        </div>
      </nav>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">

        {/* Heading */}
        <div className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
            <Sparkles size={14} />
            SELLER WORKSPACE
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Add New Product
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Showcase your products to buyers around the world.
            Add accurate details to help customers discover your business.
          </p>
        </div>

        {/* Form Card */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">

          {/* Card Header */}
          <div className="border-b border-slate-100 bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-6 text-white sm:px-9">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                <PackagePlus size={26} />
              </div>

              <div>
                <h3 className="text-lg font-bold">
                  Product Information
                </h3>
                <p className="mt-1 text-sm text-blue-100">
                  Fill in the details below to list your product.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 p-6 sm:p-9">

            {/* Basic Information */}
            <section>
              <div className="mb-5 flex items-center gap-2">
                <FileText className="text-blue-700" size={19} />
                <h4 className="font-bold text-slate-800">
                  Basic Information
                </h4>
              </div>

              <div className="space-y-5">

                <div>
                  <label className={labelClass}>
                    Product Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    placeholder="e.g. Premium Cotton Fabric"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Product Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    rows={5}
                    maxLength={2000}
                    placeholder="Describe your product, its quality, specifications and important features..."
                    className={`${inputClass} resize-y`}
                  />
                  <p className="mt-1 text-right text-xs text-slate-400">
                    {formData.description.length}/2000 characters
                  </p>
                </div>

                <div>
                  <label className={labelClass}>
                    Product Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="">Choose a category</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

              </div>
            </section>

            <div className="border-t border-slate-100" />

            {/* Price and Quantity */}
            <section>
              <div className="mb-5 flex items-center gap-2">
                <IndianRupee className="text-blue-700" size={19} />
                <h4 className="font-bold text-slate-800">
                  Pricing & Availability
                </h4>
              </div>

              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className={labelClass}>
                    Price (₹) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <IndianRupee
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      required
                      min="1"
                      step="0.01"
                      placeholder="Enter product price"
                      className={`${inputClass} pl-11`}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    Available Quantity <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Boxes
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="number"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      required
                      min="1"
                      step="1"
                      placeholder="Enter available quantity"
                      className={`${inputClass} pl-11`}
                    />
                  </div>
                </div>

              </div>
            </section>

            <div className="border-t border-slate-100" />

            {/* Location */}
            <section>
              <div className="mb-5 flex items-center gap-2">
                <Globe className="text-blue-700" size={19} />
                <h4 className="font-bold text-slate-800">
                  Product Location
                </h4>
              </div>

              <div>
                <label className={labelClass}>
                  Country <span className="text-red-500">*</span>
                </label>
                <input
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  placeholder="e.g. India"
                  className={inputClass}
                />
              </div>
            </section>

            <div className="border-t border-slate-100" />

            {/* Image */}
            <section>
              <div className="mb-5 flex items-center gap-2">
                <ImageIcon className="text-blue-700" size={19} />
                <h4 className="font-bold text-slate-800">
                  Product Image
                  <span className="ml-2 text-xs font-normal text-slate-400">
                    (Optional)
                  </span>
                </h4>
              </div>

              <div>
                <label className={labelClass}>
                  Image URL
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/product-image.jpg"
                  className={inputClass}
                />
                <p className="mt-2 text-xs text-slate-400">
                  Paste a publicly accessible image URL to display your product image.
                </p>
              </div>

              {formData.image.trim() && (
                <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <p className="mb-2 text-xs font-semibold text-slate-600">
                    Image Preview
                  </p>
                  <img
                    src={formData.image}
                    alt="Product preview"
                    className="max-h-64 w-full rounded-xl object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                    onLoad={(e) => {
                      e.currentTarget.style.display = 'block'
                    }}
                  />
                </div>
              )}
            </section>

            {/* Feedback */}
            {message && (
              <div
                className={`flex items-start gap-3 rounded-xl border p-4 ${
                  messageType === 'success'
                    ? 'border-green-200 bg-green-50 text-green-700'
                    : 'border-red-200 bg-red-50 text-red-700'
                }`}
              >
                {messageType === 'success' ? (
                  <CheckCircle size={20} className="mt-0.5 shrink-0" />
                ) : (
                  <AlertCircle size={20} className="mt-0.5 shrink-0" />
                )}
                <p className="text-sm font-medium">{message}</p>
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={onBack}
                className="rounded-xl border border-slate-200 px-7 py-3 font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-8 py-3 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    Adding Product...
                  </>
                ) : (
                  <>
                    <Tag size={19} />
                    Add Product
                  </>
                )}
              </button>

            </div>

          </form>
        </div>

        {/* Bottom Note */}
        <p className="mt-6 text-center text-xs text-slate-400">
          <CheckCircle size={13} className="mr-1 inline" />
          Your product will be submitted to the Global Trade Hub marketplace.
        </p>

      </main>
    </div>
  )
}

export default AddProduct
