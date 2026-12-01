
import { useEffect, useState } from 'react'

function MyProducts({ onBack }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchMyProducts = async () => {
      try {
        const savedUser = localStorage.getItem('user')
        const user = savedUser ? JSON.parse(savedUser) : null
        const sellerId = String(user?._id || user?.id || '')
        const token = localStorage.getItem('token')

        if (!sellerId || !token) {
          setError('Please login first to view your products.')
          return
        }

        const response = await fetch(
          'http://127.0.0.1:5000/api/products/all',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }

        const data = await response.json()

        const myProducts = data.filter(
          (product) => String(product.sellerId || '') === sellerId
        )

        setProducts(myProducts)
      } catch (error) {
        setError(error.message || 'Unable to load products.')
      } finally {
        setLoading(false)
      }
    }

    fetchMyProducts()
  }, [])

  const handleDelete = async (product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    )

    if (!confirmed) return

    try {
      const token = localStorage.getItem('token')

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
        prev.filter((p) => p._id !== product._id)
      )

      alert('Product deleted successfully!')
    } catch (error) {
      alert(error.message)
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

      <section className="bg-slate-900 text-white px-6 py-14">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-300 font-semibold tracking-wider">
            SELLER DASHBOARD
          </p>

          <h2 className="text-4xl font-bold mt-4">
            My Products
          </h2>

          <p className="text-slate-300 mt-4">
            Manage the products you have listed on Global Trade Hub.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        {loading && (
          <p className="text-center py-10 text-slate-500">
            Loading your products...
          </p>
        )}

        {error && (
          <p className="text-center py-10 text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="bg-white border rounded-2xl p-12 text-center">
            <div className="text-6xl mb-4">📦</div>

            <h3 className="text-2xl font-bold text-slate-800">
              No products listed yet
            </h3>

            <p className="text-slate-500 mt-3">
              Add a product while logged in to see it here.
            </p>
          </div>
        )}

        {!loading && products.length > 0 && (
          <>
            <p className="text-slate-600 mb-6">
              Total listed products: <strong>{products.length}</strong>
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="bg-white border rounded-2xl overflow-hidden hover:shadow-xl transition"
                >
                  <div className="h-48 bg-blue-50 flex items-center justify-center text-6xl">
                    📦
                  </div>

                  <div className="p-6">
                    <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                      {product.category || 'General'}
                    </span>

                    <h3 className="text-xl font-bold mt-4 text-slate-800">
                      {product.name}
                    </h3>

                    <p className="text-slate-500 mt-2">
                      {product.description || 'No description available.'}
                    </p>

                    <div className="mt-5 space-y-2 text-sm text-slate-600">
                      <p><strong>Price:</strong> {product.price}</p>
                      <p><strong>Quantity:</strong> {product.quantity}</p>
                      <p><strong>Country:</strong> {product.country || 'Not specified'}</p>
                    </div>

                    <button
                      onClick={() => handleDelete(product)}
                      className="w-full mt-6 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 py-3 rounded-lg font-semibold"
                    >
                      🗑 Delete Product
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      <footer className="bg-slate-900 text-white text-center py-6">
        <p className="text-slate-400">
          © 2026 Global Trade Hub. Connecting businesses across borders.
        </p>
      </footer>
    </div>
  )
}

export default MyProducts
