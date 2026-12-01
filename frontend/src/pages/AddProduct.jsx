
import { useState } from 'react'

function AddProduct({ onBack }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    quantity: '',
    country: '',
    image: '',
  })

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const savedUser = localStorage.getItem('user')
      const user = savedUser ? JSON.parse(savedUser) : null
      const sellerId = user?._id || user?.id || user?.email
      const token = localStorage.getItem('token')

      if (!sellerId || !token) {
        throw new Error('Please login before adding a product.')
      }

      // Get saved business profile
      const profileKey = `businessProfile_${sellerId}`
      const savedProfile = JSON.parse(
        localStorage.getItem(profileKey) || '{}'
      )

      const sellerName =
        savedProfile.businessName || user.name || 'Business'

      const sellerEmail = user.email || savedProfile.email || ''

      // Get business role from logged-in user
      const sellerRole = user.role || ''

      const response = await fetch('http://127.0.0.1:5000/api/products', {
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
        throw new Error(data.message || 'Failed to add product')
      }

      setMessage('Product added successfully!')

      setFormData({
        name: '',
        description: '',
        category: '',
        price: '',
        quantity: '',
        country: '',
        image: '',
      })
    } catch (error) {
      setMessage(error.message || 'Unable to add product.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b px-6 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-700">
          GlobalTrade<span className="text-slate-800">Hub</span>
        </h1>

        <button
          onClick={onBack}
          className="px-5 py-2 border border-blue-700 text-blue-700 rounded-lg hover:bg-blue-50"
        >
          ← Back
        </button>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-slate-800">
          Add New Product
        </h2>

        <p className="text-slate-500 mt-2 mb-8">
          List your products and connect with global buyers.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white border rounded-2xl p-8 shadow-sm space-y-5"
        >
          <div>
            <label className="block font-medium mb-2">Product Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter product name"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              placeholder="Describe your product"
              rows="4"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3"
            >
              <option value="">Select category</option>
              <option value="Textiles">Textiles</option>
              <option value="Machinery">Machinery</option>
              <option value="Agriculture">Agriculture</option>
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Furniture">Furniture</option>
              <option value="Construction">Construction</option>
              <option value="Packaging">Packaging</option>
            </select>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block font-medium mb-2">Price</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="1"
                placeholder="Enter price"
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Quantity</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                required
                min="1"
                placeholder="Enter quantity"
                className="w-full border rounded-lg p-3"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-2">Country</label>
            <input
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
              placeholder="Enter country"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Product Image URL (Optional)
            </label>
            <input
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Paste image URL"
              className="w-full border rounded-lg p-3"
            />
          </div>

          {message && (
            <p className="text-center font-medium text-blue-700">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 disabled:opacity-50"
          >
            {loading ? 'Adding Product...' : 'Add Product'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddProduct