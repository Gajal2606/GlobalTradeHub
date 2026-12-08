
import { useState } from 'react'

import Signup from './pages/Signup'
import Login from './pages/Login'
import Marketplace from './pages/Marketplace'
import ViewInquiries from './pages/ViewInquiries'
import MyInquiries from './pages/MyInquiries'
import AddProduct from './pages/AddProduct'
import MyProducts from './pages/MyProducts'
import Dashboard from './pages/Dashboard'
import BusinessProfile from './pages/BusinessProfile'
import Notifications from './pages/Notifications'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import AdminShipments from './pages/AdminShipments'
import DealerShipments from './pages/DealerShipments'

function App() {
  const [showSignup, setShowSignup] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [showMarketplace, setShowMarketplace] = useState(false)
  const [showInquiries, setShowInquiries] = useState(false)
  const [showMyInquiries, setShowMyInquiries] = useState(false)
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [showMyProducts, setShowMyProducts] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)
  const [showBusinessProfile, setShowBusinessProfile] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  const [showAdminShipments, setShowAdminShipments] = useState(false)
  const [showDealerShipments, setShowDealerShipments] = useState(false)

  const [showForgotPassword, setShowForgotPassword] = useState(false)

  const [resetToken] = useState(() => {
    const match = window.location.pathname.match(
      /^\/reset-password\/([^/]+)\/?$/
    )
    return match ? decodeURIComponent(match[1]) : null
  })

  const [showResetPassword, setShowResetPassword] = useState(() => {
    return /^\/reset-password\/[^/]+\/?$/.test(
      window.location.pathname
    )
  })

  const [homeSearch, setHomeSearch] = useState('')
  const [marketplaceSearch, setMarketplaceSearch] = useState('')

  // After successful login
  const handleLoginSuccess = () => {
    setShowLogin(false)
    setShowSignup(false)
    setShowForgotPassword(false)
    setShowResetPassword(false)
    setShowMarketplace(false)
    setShowInquiries(false)
    setShowMyInquiries(false)
    setShowAddProduct(false)
    setShowMyProducts(false)
    setShowBusinessProfile(false)
    setShowNotifications(false)
    setShowAdminShipments(false)
    setShowDealerShipments(false)
    setShowDashboard(true)
  }

  // Protected page navigation
  const openProtectedPage = (page, searchValue = null) => {
    const token = localStorage.getItem('token')

    if (!token) {
      setShowLogin(true)
      return
    }

    if (page === 'marketplace' && searchValue !== null) {
      setMarketplaceSearch(searchValue)
    }

    setShowSignup(false)
    setShowLogin(false)
    setShowForgotPassword(false)
    setShowResetPassword(false)

    setShowDashboard(false)
    setShowMarketplace(page === 'marketplace')
    setShowInquiries(page === 'inquiries')
    setShowMyInquiries(page === 'myInquiries')
    setShowAddProduct(page === 'addProduct')
    setShowMyProducts(page === 'myProducts')
    setShowBusinessProfile(page === 'businessProfile')
    setShowNotifications(page === 'notifications')
    setShowAdminShipments(page === 'adminShipments')
    setShowDealerShipments(page === 'dealerShipments')

    if (page === 'dashboard') {
      setShowDashboard(true)
    }
  }

  const handleDashboardNavigation = (page) => {
    openProtectedPage(page)
  }

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    setShowSignup(false)
    setShowLogin(false)
    setShowForgotPassword(false)
    setShowResetPassword(false)
    setShowMarketplace(false)
    setShowInquiries(false)
    setShowMyInquiries(false)
    setShowAddProduct(false)
    setShowMyProducts(false)
    setShowBusinessProfile(false)
    setShowNotifications(false)
    setShowAdminShipments(false)
    setShowDealerShipments(false)
    setShowDashboard(false)

    alert('Logged out successfully!')
  }

  // Reset Password
  if (showResetPassword) {
    return (
      <ResetPassword
        token={resetToken}
        onBack={() => {
          setShowResetPassword(false)
          window.history.replaceState({}, '', '/')
          setShowLogin(true)
        }}
      />
    )
  }

  // Forgot Password
  if (showForgotPassword) {
    return (
      <ForgotPassword
        onBack={() => {
          setShowForgotPassword(false)
          setShowLogin(true)
        }}
      />
    )
  }

  // Signup
  if (showSignup) {
    return <Signup onBack={() => setShowSignup(false)} />
  }

  // Login
  if (showLogin) {
    return (
      <Login
        onBack={() => setShowLogin(false)}
        onLoginSuccess={handleLoginSuccess}
        onForgotPassword={() => {
          setShowLogin(false)
          setShowForgotPassword(true)
        }}
      />
    )
  }

  // Dashboard
  if (showDashboard) {
    return (
      <Dashboard
        onNavigate={handleDashboardNavigation}
        onLogout={handleLogout}
      />
    )
  }

  // Admin Shipment Management
  if (showAdminShipments) {
    return (
      <AdminShipments
        onBack={() => {
          setShowAdminShipments(false)
          setShowDashboard(true)
        }}
      />
    )
  }

  // Dealer Shipment Tracking
  if (showDealerShipments) {
    return (
      <DealerShipments
        onBack={() => {
          setShowDealerShipments(false)
          setShowDashboard(true)
        }}
      />
    )
  }

  // Business Profile
  if (showBusinessProfile) {
    return (
      <BusinessProfile
        onBack={() => {
          setShowBusinessProfile(false)
          setShowDashboard(true)
        }}
      />
    )
  }

  // Notifications
  if (showNotifications) {
    return (
      <Notifications
        onBack={() => {
          setShowNotifications(false)
          setShowDashboard(true)
        }}
      />
    )
  }

  // Marketplace
  if (showMarketplace) {
    return (
      <Marketplace
        onBack={() => setShowDashboard(true)}
        initialSearch={marketplaceSearch}
      />
    )
  }

  // View Inquiries
  if (showInquiries) {
    return <ViewInquiries onBack={() => setShowDashboard(true)} />
  }

  // My Inquiries
  if (showMyInquiries) {
    return <MyInquiries onBack={() => setShowDashboard(true)} />
  }

  // Add Product
  if (showAddProduct) {
    return <AddProduct onBack={() => setShowDashboard(true)} />
  }

  // My Products
  if (showMyProducts) {
    return <MyProducts onBack={() => setShowDashboard(true)} />
  }

  const categories = [
    {
      icon: '🏭',
      name: 'Industrial Machinery',
      desc: 'Equipment & machinery',
    },
    {
      icon: '🌾',
      name: 'Agriculture',
      desc: 'Agricultural products',
    },
    {
      icon: '💻',
      name: 'Electronics',
      desc: 'Technology & electronics',
    },
    {
      icon: '🧵',
      name: 'Textiles',
      desc: 'Fabric & garments',
    },
    {
      icon: '🏗️',
      name: 'Construction',
      desc: 'Building materials',
    },
    {
      icon: '📦',
      name: 'Packaging',
      desc: 'Packaging solutions',
    },
  ]

  return (
    <div className="min-h-screen bg-white text-slate-800">

      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 px-6 md:px-12 py-5 shadow-sm">

        <div className="flex items-center justify-between gap-4 mb-5">

          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-blue-700">
            GlobalTrade<span className="text-slate-800">Hub</span>
          </h1>

          <div className="flex items-center gap-3">

            <button
              onClick={() => setShowLogin(true)}
              className="px-6 py-2.5 text-sm font-semibold text-blue-700 bg-white border border-blue-600 rounded-xl hover:bg-blue-50 hover:shadow-md transition-all duration-200"
            >
              Login
            </button>

            <button
              onClick={() => setShowSignup(true)}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-xl hover:bg-blue-800 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              Register
            </button>

          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[15px] font-medium text-slate-700">

          <button
            onClick={() => {
              setShowMarketplace(false)
              setShowInquiries(false)
              setShowMyInquiries(false)
              setShowAddProduct(false)
              setShowMyProducts(false)
              setShowBusinessProfile(false)
              setShowNotifications(false)
              setShowDashboard(false)
              setShowAdminShipments(false)
              setShowDealerShipments(false)
              setShowLogin(false)
              setShowSignup(false)
              setShowForgotPassword(false)
              setShowResetPassword(false)
            }}
            className="hover:text-blue-700 transition-colors"
          >
            Home
          </button>

          <button
            onClick={() => openProtectedPage('marketplace')}
            className="hover:text-blue-700 transition-colors"
          >
            Marketplace
          </button>

          <button
            onClick={() => openProtectedPage('marketplace')}
            className="hover:text-blue-700 transition-colors"
          >
            Manufacturers
          </button>

          <button
            onClick={() => openProtectedPage('marketplace')}
            className="hover:text-blue-700 transition-colors"
          >
            Distributors
          </button>

          <button
            onClick={() => {
              setShowMarketplace(false)
              setShowInquiries(false)
              setShowMyInquiries(false)
              setShowAddProduct(false)
              setShowMyProducts(false)
              setShowBusinessProfile(false)
              setShowNotifications(false)
              setShowDashboard(false)
              setShowAdminShipments(false)
              setShowDealerShipments(false)
            }}
            className="hover:text-blue-700 transition-colors"
          >
            About
          </button>

          <button
            onClick={() => openProtectedPage('inquiries')}
            className="hover:text-blue-700 transition-colors"
          >
            View Inquiries
          </button>

          <button
            onClick={() => openProtectedPage('myInquiries')}
            className="hover:text-blue-700 transition-colors"
          >
            My Inquiries
          </button>

          <button
            onClick={() => openProtectedPage('notifications')}
            className="hover:text-blue-700 transition-colors"
          >
            🔔 Notifications
          </button>

          <button
            onClick={() => openProtectedPage('myProducts')}
            className="hover:text-blue-700 transition-colors"
          >
            My Products
          </button>

          <button
            onClick={() => openProtectedPage('addProduct')}
            className="hover:text-blue-700 transition-colors"
          >
            Add Product
          </button>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-slate-900 text-white px-6 md:px-16 py-24">
        <div className="max-w-6xl mx-auto">

          <p className="text-blue-300 font-semibold mb-4 tracking-wider">
            THE GLOBAL B2B BUSINESS NETWORK
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
            Connecting Businesses.
            <span className="text-blue-400"> Growing Globally.</span>
          </h2>

          <p className="text-slate-300 text-lg mt-6 max-w-2xl leading-8">
            Discover trusted manufacturers, international dealers and
            distributors. Build partnerships and expand your business
            across global markets.
          </p>

          {/* Homepage Search */}
          <div className="bg-white rounded-xl p-2 mt-10 max-w-3xl flex flex-col md:flex-row gap-2">

            <input
              type="text"
              value={homeSearch}
              onChange={(e) => setHomeSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  openProtectedPage('marketplace', homeSearch)
                }
              }}
              placeholder="Search products, manufacturers or suppliers..."
              className="flex-1 px-4 py-3 text-slate-800 outline-none"
            />

            <button
              onClick={() => openProtectedPage('marketplace', homeSearch)}
              className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Search
            </button>

          </div>

          <div className="flex flex-wrap gap-4 mt-8 text-sm text-slate-300">
            <span>✓ Global Business Network</span>
            <span>✓ B2B Connections</span>
            <span>✓ Business Growth</span>
          </div>

          {/* Hero Buttons */}
          <div className="flex flex-wrap gap-3 mt-8">

            <button
              onClick={() => openProtectedPage('marketplace')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Explore Marketplace →
            </button>

            <button
              onClick={() => openProtectedPage('inquiries')}
              className="border border-white hover:bg-white hover:text-slate-900 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              View Inquiries →
            </button>

            <button
              onClick={() => openProtectedPage('myInquiries')}
              className="border border-blue-300 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              My Inquiries →
            </button>

            <button
              onClick={() => openProtectedPage('notifications')}
              className="border border-blue-300 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              🔔 Notifications →
            </button>

            <button
              onClick={() => openProtectedPage('addProduct')}
              className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition"
            >
              + Add Product
            </button>

            <button
              onClick={() => openProtectedPage('myProducts')}
              className="border border-blue-400 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              My Products →
            </button>

          </div>
        </div>
      </section>

      {/* Business Roles */}
      <section className="px-6 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Who We Connect</h2>

            <p className="text-slate-500 mt-3">
              A platform designed for every business in the supply chain.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="p-8 border rounded-2xl hover:shadow-lg transition">
              <div className="text-5xl mb-5">🏭</div>
              <h3 className="text-xl font-bold mb-3">Manufacturers</h3>
              <p className="text-slate-600 leading-7">
                Showcase your products, connect with global buyers and
                expand your business into new markets.
              </p>
            </div>

            <div className="p-8 border rounded-2xl hover:shadow-lg transition">
              <div className="text-5xl mb-5">🤝</div>
              <h3 className="text-xl font-bold mb-3">Dealers</h3>
              <p className="text-slate-600 leading-7">
                Discover reliable suppliers, explore products and
                establish profitable business relationships.
              </p>
            </div>

            <div className="p-8 border rounded-2xl hover:shadow-lg transition">
              <div className="text-5xl mb-5">🚚</div>
              <h3 className="text-xl font-bold mb-3">Distributors</h3>
              <p className="text-slate-600 leading-7">
                Find manufacturers, manage supply opportunities and
                strengthen your distribution network.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-slate-50 px-6 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">

          <div className="mb-12">
            <h2 className="text-3xl font-bold">Explore Categories</h2>
            <p className="text-slate-500 mt-3">
              Explore products from different industries.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => openProtectedPage('marketplace')}
                className="text-left bg-white p-6 rounded-xl border hover:shadow-md transition"
              >
                <div className="text-4xl mb-4">
                  {category.icon}
                </div>

                <h3 className="font-bold text-lg">
                  {category.name}
                </h3>

                <p className="text-slate-500 mt-2">
                  {category.desc}
                </p>
              </button>
            ))}

          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="px-6 md:px-16 py-20">
        <div className="max-w-6xl mx-auto bg-blue-700 text-white rounded-2xl p-10 md:p-16 text-center">

          <h2 className="text-3xl md:text-4xl font-bold">
            Grow Your Business Globally
          </h2>

          <p className="mt-5 text-blue-100 max-w-2xl mx-auto">
            Join Global Trade Hub and connect with manufacturers,
            dealers and distributors from the business world.
          </p>

          <button
            onClick={() => setShowSignup(true)}
            className="mt-8 bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Join Global Trade Hub
          </button>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white px-6 md:px-16 py-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-6">

          <div>
            <h2 className="text-xl font-bold">GlobalTradeHub</h2>
            <p className="text-slate-400 mt-3">
              Connecting businesses across borders.
            </p>
          </div>

          <div className="text-slate-400 text-sm">
            © 2026 Global Trade Hub. All rights reserved.
          </div>

        </div>
      </footer>

    </div>
  )
}

export default App
