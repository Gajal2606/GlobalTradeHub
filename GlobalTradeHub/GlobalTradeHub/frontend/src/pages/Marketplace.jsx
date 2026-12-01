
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

  // Edit product states
  const [editingProduct, setEditingProduct] = useState(null)
  const [editName, setEditName] = useState('')
  const [editPrice, setEditPrice] = useState('')
  const [editQuantity, setEditQuantity] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editCategory, setEditCategory] = useState('')
  const [editCountry, setEditCountry] = useState('')
  const [updating, setUpdating] = useState(false)

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    alert('Logged out successfully!')
    onBack()
  }

  // Open edit form
  const handleEditClick = (product) => {
    setEditingProduct(product)
    setEditName(product.name || '')
    setEditPrice(product.price ?? '')
    setEditQuantity(product.quantity ?? '')
    setEditDescription(product.description || '')
    setEditCategory(product.category || '')
    setEditCountry(product.country || '')
  }

  // Update product
  const handleUpdateProduct = async (e) => {
    e.preventDefault()
    setUpdating(true)

    try {
      const response = await fetch(
        `http://127.0.0.1:5000/api/products/${editingProduct._id}`,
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

  // Fetch products
  const fetchProducts = () => {
    fetch('http://127.0.0.1:5000/api/products/all')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch products')
        return res.json()
      })
      .then((data) => setProducts(data))
      .catch(() =>
        setError('Unable to load products. Please check your backend.')
      )
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchProducts()
  }, [])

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

  // Search and filter
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name?.toLowerCase().includes(search.toLowerCase()) ||
      product.description?.toLowerCase().includes(search.toLowerCase()) ||
      product.country?.toLowerCase().includes(search.toLowerCase()) ||
      product.sellerName?.toLowerCase().includes(search.toLowerCase()) ||
      product.sellerRole?.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' ||
      product.category?.toLowerCase() === category.toLowerCase()

    return matchesSearch && matchesCategory
  })

  // Delete product
  const handleDelete = async (product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    )

    if (!confirmed) return

    setDeletingId(product._id)
    setDeleteMessage('')

    try {
      const response = await fetch(
        `http://127.0.0.1:5000/api/products/${product._id}`,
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

  // Send inquiry - authenticated buyer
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
      const response = await fetch('http://127.0.0.1:5000/api/inquiries', {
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
      })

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

  // Format supplier role
  const formatSupplierRole = (role) => {
    if (!role) return 'Not specified'

    return role.charAt(0).toUpperCase() + role.slice(1).toLowerCase()
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b px-6 md:px-12 py-5 flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-2xl font-bold text-blue-700">
          GlobalTrade<span className="text-slate-800">Hub</span>
        </h1>

        <div className="flex gap-3">
          <button
            onClick={onBack}
            className="px-5 py-2 border border-blue-700 text-blue-700 rounded-lg hover:bg-blue-50"
          >
            ← Back to Home
          </button>

          <button
            onClick={handleLogout}
            className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Heading */}
      <section className="bg-slate-900 text-white px-6 md:px-16 py-16">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-300 font-semibold tracking-wider">
            GLOBAL B2B MARKETPLACE
          </p>

          <h2 className="text-4xl font-bold mt-4">
            Explore Products
          </h2>

          <p className="text-slate-300 mt-4 max-w-2xl">
            Discover products, explore suppliers and connect with businesses
            across the world.
          </p>
        </div>
      </section>

      {/* Search and filters */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-10">
        <div className="bg-white rounded-2xl shadow-sm border p-6">
          <input
            type="text"
            placeholder="Search products, suppliers or countries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="flex flex-wrap gap-3 mt-6">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  category === item
                    ? 'bg-blue-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-blue-100'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Delete status */}
      {deleteMessage && (
        <div className="max-w-6xl mx-auto px-6 md:px-12 pb-4">
          <p className="text-center text-green-700 font-medium">
            {deleteMessage}
          </p>
        </div>
      )}

      {/* Products */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 pb-16">
        {loading && (
          <p className="text-center py-12 text-slate-500">
            Loading products...
          </p>
        )}

        {error && (
          <p className="text-center py-12 text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-xl font-bold text-slate-800">
              No products found
            </h3>
            <p className="text-slate-500 mt-2">
              Try another search or category.
            </p>
          </div>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                className="bg-white border rounded-2xl overflow-hidden hover:shadow-xl transition"
              >
                {/* Product Image */}
                <div className="h-48 bg-blue-50 flex items-center justify-center overflow-hidden">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-6xl">📦</span>
                  )}
                </div>

                <div className="p-6">
                  <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                    {product.category || 'General'}
                  </span>

                  <h3 className="text-xl font-bold mt-4 text-slate-800">
                    {product.name}
                  </h3>

                  <p className="text-slate-500 mt-2 line-clamp-3">
                    {product.description || 'No description available.'}
                  </p>

                  <div className="mt-5 space-y-2 text-sm text-slate-600">
                    <p>
                      <strong>Price:</strong> {product.price}
                    </p>
                    <p>
                      <strong>Quantity:</strong> {product.quantity}
                    </p>
                    <p>
                      <strong>Country:</strong>{' '}
                      {product.country || 'Not specified'}
                    </p>
                  </div>

                  {/* Supplier Information */}
                  <div className="mt-5 p-4 bg-blue-50 border border-blue-100 rounded-xl">
                    <h4 className="font-bold text-slate-800 mb-3">
                      🏢 Supplier Information
                    </h4>

                    <p className="text-sm text-slate-700">
                      <strong>Business:</strong>{' '}
                      {product.sellerName || 'Business not provided'}
                    </p>

                    <p className="text-sm text-slate-700 mt-2 break-all">
                      <strong>Email:</strong>{' '}
                      {product.sellerEmail || 'Email not provided'}
                    </p>

                    <p className="text-sm mt-3">
                      <strong>Supplier Type:</strong>{' '}
                      <span className="inline-block ml-1 px-3 py-1 rounded-full bg-blue-700 text-white font-semibold text-xs">
                        {formatSupplierRole(product.sellerRole)}
                      </span>
                    </p>

                    <p className="text-sm text-slate-700 mt-2">
                      <strong>Supplier Country:</strong>{' '}
                      {product.country || 'Not specified'}
                    </p>
                  </div>

                  {/* Contact Supplier - Owner Protection */}
                  {String(product.sellerId || '') !== currentUserId ? (
                    <button
                      onClick={() => {
                        setSelectedProduct(product)
                        setBuyerName(currentUser.name || '')
                        setBuyerEmail(currentUser.email || '')
                        setMessage('')
                        setInquiryMessage('')
                      }}
                      className="w-full mt-6 bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold"
                    >
                      Contact Supplier
                    </button>
                  ) : (
                    <div className="w-full mt-6 bg-slate-100 text-slate-500 py-3 rounded-lg text-center font-semibold">
                      Your Own Product
                    </div>
                  )}

                  {/* Edit and Delete - Owner Only */}
                  {String(product.sellerId || '') === currentUserId && (
                    <>
                      <button
                        onClick={() => handleEditClick(product)}
                        className="w-full mt-3 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-700 py-3 rounded-lg font-semibold"
                      >
                        ✏️ Edit Product
                      </button>

                      <button
                        onClick={() => handleDelete(product)}
                        disabled={deletingId === product._id}
                        className="w-full mt-3 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 py-3 rounded-lg font-semibold disabled:opacity-50"
                      >
                        {deletingId === product._id
                          ? 'Deleting...'
                          : '🗑 Delete Product'}
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">
                Edit Product
              </h2>

              <button
                onClick={() => setEditingProduct(null)}
                className="text-gray-500 hover:text-red-500 text-2xl"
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
                className="w-full border rounded-lg px-4 py-3"
              />

              <textarea
                placeholder="Product description"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows="3"
                className="w-full border rounded-lg px-4 py-3 resize-none"
              />

              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                required
                className="w-full border rounded-lg px-4 py-3"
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
                className="w-full border rounded-lg px-4 py-3"
              />

              <input
                type="number"
                placeholder="Quantity"
                value={editQuantity}
                onChange={(e) => setEditQuantity(e.target.value)}
                required
                min="0"
                className="w-full border rounded-lg px-4 py-3"
              />

              <input
                type="text"
                placeholder="Country"
                value={editCountry}
                onChange={(e) => setEditCountry(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
              />

              <button
                type="submit"
                disabled={updating}
                className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white py-3 rounded-lg font-semibold"
              >
                {updating ? 'Updating...' : 'Save Changes'}
              </button>

              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-lg font-semibold"
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Inquiry Form Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">
                Send Inquiry
              </h2>

              <button
                onClick={() => setSelectedProduct(null)}
                className="text-gray-500 hover:text-red-500 text-2xl"
              >
                ×
              </button>
            </div>

            <p className="text-blue-700 font-semibold mb-5">
              Product: {selectedProduct.name}
            </p>

            <form onSubmit={handleInquiry} className="space-y-4">
              <input
                type="text"
                placeholder="Your full name"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                required
                className="w-full border rounded-lg px-4 py-3"
              />

              <input
                type="email"
                placeholder="Your email address"
                value={buyerEmail}
                onChange={(e) => setBuyerEmail(e.target.value)}
                required
                className="w-full border rounded-lg px-4 py-3"
              />

              <textarea
                placeholder="Write your inquiry..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows="4"
                className="w-full border rounded-lg px-4 py-3 resize-none"
              />

              <button
                type="submit"
                disabled={sending}
                className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white py-3 rounded-lg font-semibold"
              >
                {sending ? 'Sending...' : 'Send Inquiry'}
              </button>
            </form>

            {inquiryMessage && (
              <p
                className={`mt-4 text-center font-medium ${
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
      <footer className="bg-slate-900 text-white text-center py-6">
        <p className="text-slate-400">
          © 2026 Global Trade Hub. Connecting businesses across borders.
        </p>
      </footer>
    </div>
  )
}

export default Marketplace
