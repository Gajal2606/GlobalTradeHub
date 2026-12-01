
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
          'http://localhost:5000/api/notifications',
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
      description: 'Explore products and connect with suppliers.',
      icon: '🌍',
      page: 'marketplace',
      color: 'bg-blue-100',
    },
    {
      title: 'Add Product',
      description: 'List new products for global buyers.',
      icon: '➕',
      page: 'addProduct',
      color: 'bg-green-100',
    },
    {
      title: 'My Products',
      description: 'Manage your listed products.',
      icon: '📦',
      page: 'myProducts',
      color: 'bg-orange-100',
    },
    {
      title: 'View Inquiries',
      description: 'Manage inquiries received from buyers.',
      icon: '📩',
      page: 'inquiries',
      color: 'bg-purple-100',
    },
    {
      title: 'My Inquiries',
      description: 'Track inquiries you sent to suppliers.',
      icon: '🛒',
      page: 'myInquiries',
      color: 'bg-pink-100',
    },
    {
      title: 'Business Profile',
      description: 'View and manage your business profile.',
      icon: '🏢',
      page: 'businessProfile',
      color: 'bg-yellow-100',
    },
    {
      title: 'Notifications',
      description: 'View updates about your inquiries.',
      icon: '🔔',
      page: 'notifications',
      color: 'bg-red-100',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="bg-white border-b px-6 md:px-12 py-5 flex flex-wrap items-center justify-between gap-4">

        <h1 className="text-2xl font-bold text-blue-700">
          GlobalTrade<span className="text-slate-800">Hub</span>
        </h1>

        <div className="flex flex-wrap items-center gap-3">

          {/* Notification Bell */}
          <button
            onClick={() => onNavigate('notifications')}
            className="relative px-4 py-2 border border-blue-700 text-blue-700 rounded-lg hover:bg-blue-50"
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
            className="px-5 py-2 border border-blue-700 text-blue-700 rounded-lg hover:bg-blue-50"
          >
            Marketplace
          </button>

          <button
            onClick={onLogout}
            className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Welcome Section */}
      <section className="px-6 md:px-12 py-10">
        <div className="max-w-7xl mx-auto">

          <div className="bg-slate-900 text-white rounded-2xl p-8 md:p-12">

            <p className="text-blue-300 font-semibold tracking-wider">
              GLOBAL TRADE HUB
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Welcome, {userName}! 👋
            </h2>

            <p className="text-slate-300 mt-4 text-lg">
              Your business dashboard
            </p>

            <div className="mt-6 inline-block bg-blue-600 px-4 py-2 rounded-lg">
              {userRole}
            </div>

            <p className="text-slate-300 mt-6 max-w-2xl leading-7">
              Manage your products, connect with businesses, track inquiries
              and grow your business through Global Trade Hub.
            </p>
          </div>

          {/* Dashboard Cards */}
          <div className="mt-10">

            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              Dashboard
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {dashboardItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => onNavigate(item.page)}
                  className="relative text-left bg-white border rounded-2xl p-7 hover:shadow-lg hover:-translate-y-1 transition duration-200"
                >

                  {/* Card Notification Count */}
                  {item.page === 'notifications' && unreadCount > 0 && (
                    <span className="absolute top-4 right-4 bg-red-600 text-white text-sm font-bold min-w-7 h-7 px-2 rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}

                  <div
                    className={`${item.color} w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-5`}
                  >
                    {item.icon}
                  </div>

                  <h3 className="text-xl font-bold text-slate-800">
                    {item.title}
                  </h3>

                  <p className="text-slate-500 mt-3 leading-6">
                    {item.description}
                  </p>

                  {item.page === 'notifications' && unreadCount > 0 && (
                    <p className="text-red-600 font-semibold mt-3">
                      {unreadCount} unread notification
                      {unreadCount !== 1 ? 's' : ''}
                    </p>
                  )}

                  <div className="text-blue-700 font-semibold mt-5">
                    Open →
                  </div>

                </button>
              ))}

            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-slate-500 border-t">
        © 2026 Global Trade Hub. All rights reserved.
      </footer>

    </div>
  )
}

export default Dashboard
