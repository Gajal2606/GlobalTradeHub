
import { useEffect, useState } from 'react'

function Marketplace({ onBack, initialSearch = '' }) {
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}')
  const currentUserId = String(currentUser._id || currentUser.id || '')
  const token = localStorage.getItem('token')

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState(initialSearch)
  const [category, setCategory] = useState('All')

  const [selectedProduct, setSelectedProduct] = useState(null)
  const [buyerName, setBuyerName] = useState(currentUser.name || '')
  const [buyerEmail, setBuyerEmail] = useState(currentUser.email || '')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [inquiryMessage, setInquiryMessage] = useState('')
  const [deleteMessage, setDeleteMessage] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  const [editingProduct, setEditingProduct] = useState(null)
  const [editName, setEditName] = useState('')
  const [editPrice, setEditPrice] = useState('')
  const [editQuantity, setEditQuantity] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editCategory, setEditCategory] = useState('')
  const [editCountry, setEditCountry] = useState('')
  const [updating, setUpdating] = useState(false)

  const categories = [
    'All',
    'Textiles',
    'Machinery',
    'Agriculture',
    'Electronics',
    'Fashion',
    'Furniture',
    'Construction',
    'Packaging',
  ]

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        'http://https://global-trade-hub-4amd.onrender.com/api/products/all'
      )

      if (!response.ok) {
        throw new Error('Failed to fetch products')
      }

      const data = await response.json()
      setProducts(data)
    } catch (error) {
      setError('Unable to load products. Please check your backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    alert('Logged out successfully!')
    onBack()
  }

  const handleEditClick = (product) => {
    setEditingProduct(product)
    setEditName(product.name || '')
    setEditPrice(product.price ?? '')
    setEditQuantity(product.quantity ?? '')
    setEditDescription(product.description || '')
    setEditCategory(product.category || '')
    setEditCountry(product.country || '')
  }

  const handleUpdateProduct = async (e) => {
    e.preventDefault()
    setUpdating(true)

    try {
      const response = await fetch(
        `http://https://global-trade-hub-4amd.onrender.com/api/products/${editingProduct._id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: editName,
            price: Number(editPrice),
            quantity: Number(editQuantity),
            description: editDescription,
            category: editCategory,
            country: editCountry,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update product')
      }

      setProducts((prev) =>
        prev.map((p) =>
          p._id === editingProduct._id
            ? {
                ...p,
                name: editName,
                price: Number(editPrice),
                quantity: Number(editQuantity),
                description: editDescription,
                category: editCategory,
                country: editCountry,
              }
            : p
        )
      )

      setEditingProduct(null)
      alert('Product updated successfully!')
    } catch (error) {
      alert(error.message || 'Failed to update product')
    } finally {
      setUpdating(false)
    }
  }

  const handleDelete = async (product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    )

    if (!confirmed) return

    setDeletingId(product._id)
    setDeleteMessage('')

    try {
      const response = await fetch(
        `http://https://global-trade-hub-4amd.onrender.com/api/products/${product._id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete product')
      }

      setProducts((prev) =>
        prev.filter((item) => item._id !== product._id)
      )

      setDeleteMessage('Product deleted successfully!')
    } catch (error) {
      setDeleteMessage(error.message || 'Unable to delete product.')
    } finally {
      setDeletingId(null)
    }
  }

  const handleInquiry = async (e) => {
    e.preventDefault()

    if (!buyerName.trim() || !buyerEmail.trim() || !message.trim()) {
      setInquiryMessage('Please fill in all fields.')
      return
    }

    if (String(selectedProduct.sellerId || '') === currentUserId) {
      setInquiryMessage('You cannot send an inquiry to your own product.')
      return
    }

    setSending(true)
    setInquiryMessage('')

    try {
      const response = await fetch(
        'http://https://global-trade-hub-4amd.onrender.com/api/inquiries',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            productId: selectedProduct._id,
            productName: selectedProduct.name,
            buyerName,
            buyerEmail,
            message,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to send inquiry')
      }

      setInquiryMessage('Inquiry sent successfully!')
      setBuyerName(currentUser.name || '')
      setBuyerEmail(currentUser.email || '')
      setMessage('')

      setTimeout(() => {
        setSelectedProduct(null)
        setInquiryMessage('')
      }, 1500)
    } catch (error) {
      setInquiryMessage(error.message || 'Failed to send inquiry.')
    } finally {
      setSending(false)
    }
  }

  const formatSupplierRole = (role) => {
    if (!role) return 'Not specified'
    return role.charAt(0).toUpperCase() + role.slice(1).toLowerCase()
  }

  const filteredProducts = products.filter((product) => {
    const searchTerm = search.toLowerCase()

    const matchesSearch =
      product.name?.toLowerCase().includes(searchTerm) ||
      product.description?.toLowerCase().includes(searchTerm) ||
      product.country?.toLowerCase().includes(searchTerm) ||
      product.sellerName?.toLowerCase().includes(searchTerm) ||
      product.sellerRole?.toLowerCase().includes(searchTerm)

    const matchesCategory =
      category === 'All' ||
      product.category?.toLowerCase() === category.toLowerCase()

    return matchesSearch && matchesCategory
  })

  const closeInquiry = () => {
    if (sending) return
    setSelectedProduct(null)
    setInquiryMessage('')
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-4">

          <h1 className="text-2xl font-extrabold tracking-tight text-blue-700">
            GlobalTrade<span className="text-slate-800">Hub</span>
          </h1>

          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-blue-50 hover:text-blue-700 transition"
            >
              ← Back
            </button>

            <button
              onClick={handleLogout}
              className="px-5 py-2.5 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-blue-950 to-blue-800 text-white">
        <div className="absolute -right-20 -top-24 w-80 h-80 rounded-full bg-blue-400 opacity-10" />

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <p className="text-blue-300 font-bold tracking-widest text-sm uppercase">
            Global B2B Marketplace
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold mt-5 leading-tight">
            Explore Products
            <br />
            <span className="text-blue-300">Connect Worldwide.</span>
          </h2>

          <p className="text-slate-300 mt-5 max-w-2xl leading-7 text-lg">
            Discover quality products, explore trusted suppliers and connect
            with businesses across the world through Global Trade Hub.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-3">
              <p className="text-2xl font-bold">{products.length}</p>
              <p className="text-sm text-slate-300">Listed Products</p>
            </div>

            <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-3">
              <p className="text-2xl font-bold">{categories.length - 1}</p>
              <p className="text-sm text-slate-300">Categories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Categories */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-10">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-blue-600 text-sm font-bold uppercase tracking-wider">
                Find what you need
              </p>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                Search Marketplace
              </h2>
            </div>

            <p className="text-sm text-slate-500">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
            </p>
          </div>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">
              🔍
            </span>

            <input
              type="text"
              placeholder="Search products, suppliers or countries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-slate-200 bg-slate-50 rounded-xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          <div className="mt-6">
            <p className="text-sm font-bold text-slate-700 mb-3">
              Browse by category
            </p>

            <div className="flex flex-wrap gap-3">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition ${
                    category === item
                      ? 'bg-blue-700 text-white shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Delete Status */}
      {deleteMessage && (
        <div className="max-w-7xl mx-auto px-6 md:px-10 pb-5">
          <p className="text-center text-green-700 bg-green-50 border border-green-200 rounded-xl p-3 font-semibold">
            {deleteMessage}
          </p>
        </div>
      )}

      {/* Product Listing */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-16">

        {loading && (
          <div className="bg-white rounded-2xl border border-slate-200 py-20 text-center">
            <div className="text-5xl mb-4 animate-pulse">📦</div>
            <p className="text-slate-600 font-semibold">
              Loading marketplace products...
            </p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
            <div className="text-4xl mb-3">⚠️</div>
            <p className="text-red-600 font-semibold">{error}</p>
            <button
              onClick={fetchProducts}
              className="mt-5 px-6 py-2.5 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <div className="text-6xl mb-5">📦</div>
            <h3 className="text-2xl font-bold text-slate-800">
              No products found
            </h3>
            <p className="text-slate-500 mt-3">
              Try another search term or select a different category.
            </p>

            <button
              onClick={() => {
                setSearch('')
                setCategory('All')
              }}
              className="mt-6 px-6 py-3 bg-blue-700 text-white rounded-xl font-semibold hover:bg-blue-800"
            >
              Clear Filters
            </button>
          </div>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <>
            <div className="flex flex-wrap justify-between items-center gap-3 mb-7">
              <div>
                <p className="text-sm text-blue-600 font-bold uppercase tracking-wider">
                  Discover opportunities
                </p>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  Available Products
                </h2>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProducts.map((product) => {
                const isOwner =
                  String(product.sellerId || '') === currentUserId

                return (
                  <article
                    key={product._id}
                    className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 hover:border-blue-200 transition-all duration-300"
                  >

                    {/* Product Image */}
                    <div className="relative h-56 bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center overflow-hidden">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <span className="text-7xl">📦</span>
                      )}

                      <span className="absolute top-4 left-4 bg-white/95 text-blue-700 px-3 py-1.5 rounded-full text-xs font-bold shadow-sm">
                        {product.category || 'General'}
                      </span>

                      {isOwner && (
                        <span className="absolute top-4 right-4 bg-slate-900 text-white px-3 py-1.5 rounded-full text-xs font-semibold">
                          Your Listing
                        </span>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="p-6">

                      <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-blue-700 transition">
                        {product.name}
                      </h3>

                      <p className="text-slate-500 text-sm mt-3 leading-6 min-h-[60px] line-clamp-3">
                        {product.description || 'No description available.'}
                      </p>

                      <div className="grid grid-cols-2 gap-3 mt-5">
                        <div className="bg-blue-50 rounded-xl p-3">
                          <p className="text-xs text-slate-500 font-semibold">
                            PRICE
                          </p>
                          <p className="text-lg font-extrabold text-blue-800 mt-1">
                            {product.price ?? 'N/A'}
                          </p>
                        </div>

                        <div className="bg-emerald-50 rounded-xl p-3">
                          <p className="text-xs text-slate-500 font-semibold">
                            QUANTITY
                          </p>
                          <p className="text-lg font-extrabold text-emerald-800 mt-1">
                            {product.quantity ?? 'N/A'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-slate-600 mt-4">
                        <span>📍</span>
                        <span>{product.country || 'Country not specified'}</span>
                      </div>

                      {/* Supplier Information */}
                      <div className="mt-5 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                        <h4 className="font-bold text-slate-800 mb-3">
                          🏢 Supplier Information
                        </h4>

                        <p className="text-sm text-slate-600">
                          <strong className="text-slate-800">Business:</strong>{' '}
                          {product.sellerName || 'Business not provided'}
                        </p>

                        <p className="text-sm text-slate-600 mt-2 break-all">
                          <strong className="text-slate-800">Email:</strong>{' '}
                          {product.sellerEmail || 'Email not provided'}
                        </p>

                        <p className="text-sm text-slate-600 mt-3">
                          <strong className="text-slate-800">Supplier Type:</strong>{' '}
                          <span className="inline-block px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 font-semibold text-xs">
                            {formatSupplierRole(product.sellerRole)}
                          </span>
                        </p>
                      </div>

                      {/* Contact Supplier */}
                      {!isOwner ? (
                        <button
                          onClick={() => {
                            setSelectedProduct(product)
                            setBuyerName(currentUser.name || '')
                            setBuyerEmail(currentUser.email || '')
                            setMessage('')
                            setInquiryMessage('')
                          }}
                          className="w-full mt-6 bg-blue-700 hover:bg-blue-800 text-white py-3.5 rounded-xl font-bold transition shadow-sm"
                        >
                          Contact Supplier →
                        </button>
                      ) : (
                        <div className="w-full mt-6 bg-slate-100 text-slate-500 py-3.5 rounded-xl text-center font-semibold">
                          ✓ Your Own Product
                        </div>
                      )}

                      {/* Owner Controls */}
                      {isOwner && (
                        <div className="grid grid-cols-2 gap-3 mt-3">
                          <button
                            onClick={() => handleEditClick(product)}
                            className="bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-700 py-3 rounded-xl font-semibold transition"
                          >
                            ✏️ Edit
                          </button>

                          <button
                            onClick={() => handleDelete(product)}
                            disabled={deletingId === product._id}
                            className="bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 py-3 rounded-xl font-semibold transition disabled:opacity-50"
                          >
                            {deletingId === product._id
                              ? 'Deleting...'
                              : '🗑 Delete'}
                          </button>
                        </div>
                      )}

                    </div>
                  </article>
                )
              })}
            </div>
          </>
        )}
      </section>

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-7 md:p-8 max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-blue-600 text-xs font-bold uppercase tracking-wider">
                  Product Management
                </p>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  Edit Product
                </h2>
              </div>

              <button
                onClick={() => setEditingProduct(null)}
                className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600 text-2xl transition"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleUpdateProduct} className="space-y-4">
              <input
                type="text"
                placeholder="Product name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                required
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                placeholder="Product description"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows="3"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-blue-500"
              />

              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                required
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select category</option>
                {categories.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Price"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                required
                min="0"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="number"
                placeholder="Quantity"
                value={editQuantity}
                onChange={(e) => setEditQuantity(e.target.value)}
                required
                min="0"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                placeholder="Country"
                value={editCountry}
                onChange={(e) => setEditCountry(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="submit"
                disabled={updating}
                className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white py-3.5 rounded-xl font-bold transition"
              >
                {updating ? 'Updating...' : 'Save Changes'}
              </button>

              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-semibold transition"
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Inquiry Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-7 md:p-8 max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-blue-600 text-xs font-bold uppercase tracking-wider">
                  Connect with Supplier
                </p>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  Send Inquiry
                </h2>
              </div>

              <button
                onClick={closeInquiry}
                disabled={sending}
                className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600 text-2xl transition disabled:opacity-50"
              >
                ×
              </button>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
              <p className="text-xs font-bold text-blue-700 uppercase">
                Selected Product
              </p>
              <p className="text-slate-900 font-bold mt-1">
                {selectedProduct.name}
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Supplier: {selectedProduct.sellerName || 'Not provided'}
              </p>
            </div>

            <form onSubmit={handleInquiry} className="space-y-4">
              <input
                type="text"
                placeholder="Your full name"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                required
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="email"
                placeholder="Your email address"
                value={buyerEmail}
                onChange={(e) => setBuyerEmail(e.target.value)}
                required
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                placeholder="Write your inquiry..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows="4"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="submit"
                disabled={sending}
                className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white py-3.5 rounded-xl font-bold transition"
              >
                {sending ? 'Sending Inquiry...' : 'Send Inquiry →'}
              </button>
            </form>

            {inquiryMessage && (
              <p
                className={`mt-4 text-center font-semibold ${
                  inquiryMessage.includes('successfully')
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}
              >
                {inquiryMessage}
              </p>
            )}

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 text-center">
          <h3 className="text-xl font-bold">
            GlobalTrade<span className="text-blue-400">Hub</span>
          </h3>
          <p className="text-slate-400 text-sm mt-3">
            © 2026 Global Trade Hub. Connecting businesses across borders.
          </p>
        </div>
      </footer>

    </div>
  )
}

export default Marketplace

