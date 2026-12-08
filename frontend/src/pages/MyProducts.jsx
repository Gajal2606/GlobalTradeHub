
import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  Globe,
  Package,
  PackageOpen,
  Trash2,
  MapPin,
  Boxes,
  IndianRupee,
  Tag,
  Loader2,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  ShoppingBag,
} from 'lucide-react'

function MyProducts({ onBack }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  const fetchMyProducts = async () => {
    setLoading(true)
    setError('')

    try {
      const savedUser = localStorage.getItem('user')
      const user = savedUser ? JSON.parse(savedUser) : null
      const sellerId = String(user?._id || user?.id || '')
      const token = localStorage.getItem('token')

      if (!sellerId || !token) {
        throw new Error('Please login first to view your products.')
      }

      const response = await fetch(
        'http://https://global-trade-hub-4amd.onrender.com/api/products/all',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (!response.ok) {
        throw new Error('Failed to fetch products.')
      }

      const data = await response.json()

      if (!Array.isArray(data)) {
        throw new Error('Invalid product data received from server.')
      }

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

  useEffect(() => {
    fetchMyProducts()
  }, [])

  const handleDelete = async (product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    )

    if (!confirmed) return

    setDeletingId(product._id)

    try {
      const token = localStorage.getItem('token')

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
        throw new Error(data.message || 'Failed to delete product.')
      }

      setProducts((previous) =>
        previous.filter((item) => item._id !== product._id)
      )

      alert('Product deleted successfully!')
    } catch (error) {
      alert(error.message || 'Unable to delete product.')
    } finally {
      setDeletingId(null)
    }
  }

  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString('en-IN')
  }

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
            Back
          </button>

        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 px-5 py-14 text-white sm:px-8">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-wider text-blue-200">
            <ShoppingBag size={14} />
            SELLER WORKSPACE
          </div>

          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                My Products
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Manage your product listings, monitor available stock and
                keep your marketplace catalogue up to date.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-blue-200">
                <Package size={25} />
              </div>

              <div>
                <p className="text-xs text-slate-300">
                  Total Listed Products
                </p>
                <p className="text-2xl font-extrabold">
                  {products.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12">

        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Your Product Catalogue
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              All products listed by your business.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchMyProducts}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-blue-500 hover:text-blue-700 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? 'animate-spin' : ''}
            />
            Refresh
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-3xl border border-slate-200 bg-white py-20 text-center shadow-sm">
            <Loader2
              size={35}
              className="mx-auto animate-spin text-blue-700"
            />
            <p className="mt-4 font-semibold text-slate-700">
              Loading your products...
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Please wait while we fetch your listings.
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-3xl border border-red-200 bg-white p-10 text-center shadow-sm">
            <AlertCircle
              size={38}
              className="mx-auto text-red-500"
            />
            <h3 className="mt-4 text-lg font-bold text-slate-800">
              Unable to load products
            </h3>
            <p className="mt-2 text-sm text-red-600">{error}</p>

            <button
              type="button"
              onClick={fetchMyProducts}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              <RefreshCw size={17} />
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-700">
              <PackageOpen size={40} />
            </div>

            <h3 className="mt-6 text-2xl font-extrabold text-slate-800">
              No Products Listed Yet
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
              You haven't added any products yet. Start listing your
              products to connect with buyers around the world.
            </p>

            <button
              type="button"
              onClick={onBack}
              className="mt-7 rounded-xl bg-blue-700 px-7 py-3 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-800"
            >
              Back to Dashboard
            </button>
          </div>
        )}

        {/* Product Cards */}
        {!loading && !error && products.length > 0 && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {products.map((product) => (
              <article
                key={product._id}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* Product Image */}
                <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 to-slate-100">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                  ) : (
                    <div className="flex flex-col items-center text-blue-300">
                      <Package size={65} strokeWidth={1.2} />
                      <span className="mt-2 text-xs font-semibold text-slate-400">
                        No product image
                      </span>
                    </div>
                  )}

                  <div className="absolute left-4 top-4">
                    <span className="rounded-full border border-white/70 bg-white/95 px-3 py-1.5 text-xs font-bold text-blue-700 shadow-sm">
                      {product.category || 'General'}
                    </span>
                  </div>
                </div>

                {/* Product Details */}
                <div className="p-6">

                  <h4 className="line-clamp-1 text-xl font-extrabold text-slate-900">
                    {product.name}
                  </h4>

                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
                    {product.description || 'No description available.'}
                  </p>

                  {/* Price */}
                  <div className="mt-5 rounded-2xl bg-blue-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Listed Price
                    </p>

                    <div className="mt-1 flex items-center gap-1 text-blue-800">
                      <IndianRupee size={19} />
                      <span className="text-2xl font-extrabold">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                  </div>

                  {/* Information */}
                  <div className="mt-5 space-y-3">

                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-slate-500">
                        <Boxes size={16} />
                        Available Quantity
                      </span>
                      <span className="font-bold text-slate-800">
                        {product.quantity ?? 0}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-slate-500">
                        <MapPin size={16} />
                        Country
                      </span>
                      <span className="font-semibold text-slate-800">
                        {product.country || 'Not specified'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-slate-500">
                        <Tag size={16} />
                        Category
                      </span>
                      <span className="font-semibold text-slate-800">
                        {product.category || 'General'}
                      </span>
                    </div>

                  </div>

                  {/* Delete */}
                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <button
                      type="button"
                      onClick={() => handleDelete(product)}
                      disabled={deletingId === product._id}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-3 font-bold text-red-600 transition hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {deletingId === product._id ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Deleting...
                        </>
                      ) : (
                        <>
                          <Trash2 size={18} />
                          Delete Product
                        </>
                      )}
                    </button>
                  </div>

                </div>
              </article>
            ))}

          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-10 bg-slate-950 px-5 py-7 text-center text-sm text-slate-400">
        <div className="mb-2 flex items-center justify-center gap-2 text-white">
          <Globe size={17} className="text-blue-400" />
          <span className="font-bold">
            GlobalTradeHub
          </span>
        </div>
        © 2026 Global Trade Hub. Connecting businesses across borders.
      </footer>

    </div>
  )
}

export default MyProducts
