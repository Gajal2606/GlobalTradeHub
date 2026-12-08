
import { useEffect, useState } from 'react'

function Dashboard({ onNavigate, onLogout }) {
  const storedUser = JSON.parse(localStorage.getItem('user') || '{}')
  const userName = storedUser.name || 'User'
  const userRole = storedUser.role || 'Business Member'

  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    const fetchUnreadNotifications = async () => {
      try {
        const token = localStorage.getItem('token')

        const response = await fetch(
          'https://global-trade-hub-4amd.onrender.com/api/notifications',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        if (!response.ok) return

        const data = await response.json()

        setUnreadCount(
          data.filter((notification) => !notification.isRead).length
        )
      } catch (error) {
        console.error('Failed to fetch notifications:', error)
      }
    }

    fetchUnreadNotifications()
  }, [])

  const dashboardItems = [
    {
      title: 'Marketplace',
      description: 'Explore products and connect with suppliers worldwide.',
      icon: '🌍',
      page: 'marketplace',
      color: 'bg-blue-50',
    },
    {
      title: 'Add Product',
      description: 'Showcase your products to potential global buyers.',
      icon: '➕',
      page: 'addProduct',
      color: 'bg-emerald-50',
    },
    {
      title: 'My Products',
      description: 'View, update and manage your listed products.',
      icon: '📦',
      page: 'myProducts',
      color: 'bg-orange-50',
    },
    {
      title: 'View Inquiries',
      description: 'Manage inquiries received from interested buyers.',
      icon: '📩',
      page: 'inquiries',
      color: 'bg-purple-50',
    },
    {
      title: 'My Inquiries',
      description: 'Track the inquiries you have sent to suppliers.',
      icon: '🛒',
      page: 'myInquiries',
      color: 'bg-pink-50',
    },
    {
      title: 'Business Profile',
      description: 'Manage your business information and details.',
      icon: '🏢',
      page: 'businessProfile',
      color: 'bg-amber-50',
    },
    {
      title: 'Notifications',
      description: 'Stay updated about your inquiries and activities.',
      icon: '🔔',
      page: 'notifications',
      color: 'bg-red-50',
    },
  ]

  // Show shipment options according to user role
  if (userRole === 'admin') {
    dashboardItems.push({
      title: 'Shipment Management',
      description: 'Create shipments, view all deliveries and update tracking status.',
      icon: '🚚',
      page: 'adminShipments',
      color: 'bg-indigo-50',
    })
  }

  if (userRole === 'dealer') {
    dashboardItems.push({
      title: 'Track My Shipments',
      description: 'View your shipment details and monitor delivery status.',
      icon: '📍',
      page: 'dealerShipments',
      color: 'bg-cyan-50',
    })
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="sticky top-0 z-20 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-4">

          <button
            onClick={() => onNavigate('dashboard')}
            className="text-2xl font-extrabold tracking-tight text-blue-700"
          >
            GlobalTrade<span className="text-slate-800">Hub</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">

            <button
              onClick={() => onNavigate('notifications')}
              className="relative px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-blue-50 hover:text-blue-700 transition"
            >
              🔔 Notifications

              {unreadCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold min-w-6 h-6 px-1 rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onNavigate('marketplace')}
              className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-sm"
            >
              Marketplace
            </button>

            <button
              onClick={onLogout}
              className="px-5 py-2.5 rounded-xl border border-red-200 text-red-600 font-semibold hover:bg-red-50 transition"
            >
              Logout
            </button>

          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 md:px-10 py-10">

        {/* Welcome Banner */}
        <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-blue-950 to-blue-800 text-white rounded-3xl p-8 md:p-12 shadow-xl">

          <div className="absolute -right-16 -top-20 w-72 h-72 bg-blue-400 opacity-10 rounded-full" />
          <div className="absolute right-28 -bottom-32 w-72 h-72 bg-white opacity-5 rounded-full" />

          <div className="relative z-10 max-w-3xl">

            <p className="text-blue-300 font-bold tracking-widest text-sm uppercase">
              Global Trade Hub
            </p>

            <h1 className="text-3xl md:text-5xl font-extrabold mt-4 leading-tight">
              Welcome back, {userName}! 👋
            </h1>

            <p className="text-slate-300 mt-4 text-base md:text-lg">
              Your business journey starts here.
            </p>

            <div className="inline-flex items-center gap-2 mt-6 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              {userRole}
            </div>

            <p className="text-slate-300 mt-6 leading-7">
              Manage your products, connect with businesses, track inquiries
              and discover new opportunities in the global marketplace.
            </p>

            <button
              onClick={() => onNavigate('marketplace')}
              className="mt-8 bg-white text-blue-800 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 hover:-translate-y-0.5 transition shadow-md"
            >
              Explore Marketplace →
            </button>

          </div>
        </section>

        {/* Dashboard Heading */}
        <section className="mt-12">

          <div className="flex flex-wrap justify-between items-end gap-3 mb-7">
            <div>
              <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                Workspace
              </p>

              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-2">
                Your Dashboard
              </h2>

              <p className="text-slate-500 mt-2">
                Everything you need to manage your business in one place.
              </p>
            </div>

            <div className="text-sm text-slate-500 bg-white border border-slate-200 rounded-lg px-4 py-2">
              {dashboardItems.length} Quick Access Sections
            </div>
          </div>

          {/* Dashboard Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {dashboardItems.map((item) => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className="group relative text-left bg-white border border-slate-200 rounded-2xl p-7 hover:border-blue-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >

                {item.page === 'notifications' && unreadCount > 0 && (
                  <span className="absolute top-5 right-5 bg-red-600 text-white text-xs font-bold min-w-7 h-7 px-2 rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}

                <div className={`${item.color} w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition">
                  {item.title}
                </h3>

                <p className="text-slate-500 mt-3 leading-6 min-h-[48px]">
                  {item.description}
                </p>

                {item.page === 'notifications' && unreadCount > 0 && (
                  <p className="text-red-600 text-sm font-semibold mt-3">
                    {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                  </p>
                )}

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                  <span className="text-blue-700 font-bold text-sm">
                    Open Section
                  </span>

                  <span className="text-blue-700 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>

              </button>
            ))}

          </div>
        </section>

        {/* Bottom Information */}
        <section className="mt-12 bg-blue-50 border border-blue-100 rounded-2xl p-6 md:p-8">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Ready to grow your business?
              </h3>

              <p className="text-slate-600 mt-2">
                Discover products, connect with suppliers and explore new trade opportunities.
              </p>
            </div>

            <button
              onClick={() => onNavigate('marketplace')}
              className="shrink-0 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Visit Marketplace →
            </button>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-7 text-center text-sm text-slate-500">
          © 2026 Global Trade Hub. All rights reserved.
        </div>
      </footer>

    </div>
  )
}

export default Dashboard
