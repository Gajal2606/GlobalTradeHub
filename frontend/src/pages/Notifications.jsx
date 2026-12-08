
import { useEffect, useState } from 'react'
import {
  Bell,
  CheckCircle2,
  XCircle,
  Clock,
  Check,
  RefreshCw,
  Inbox,
  ArrowLeft,
  Globe,
  Sparkles,
  BellRing,
  ShieldCheck,
} from 'lucide-react'

function Notifications({ onBack }) {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [markingId, setMarkingId] = useState(null)

  const fetchNotifications = async () => {
    try {
      setLoading(true)
      setError('')

      const token = localStorage.getItem('token')

      const response = await fetch('https://global-trade-hub-4amd.onrender.com/api/notifications', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to load notifications')
      }

      const data = await response.json()
      setNotifications(data)
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNotifications()
  }, [])

  const markAsRead = async (notificationId) => {
    try {
      setMarkingId(notificationId)

      const token = localStorage.getItem('token')

      const response = await fetch(
        `https://global-trade-hub-4amd.onrender.com/api/notifications/${notificationId}/read`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (!response.ok) {
        throw new Error('Failed to mark notification as read')
      }

      setNotifications((prev) =>
        prev.map((notification) =>
          notification._id === notificationId
            ? { ...notification, isRead: true }
            : notification
        )
      )
    } catch (err) {
      alert(err.message)
    } finally {
      setMarkingId(null)
    }
  }

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length

  const acceptedCount = notifications.filter(
    (notification) => notification.type === 'Accepted'
  ).length

  const rejectedCount = notifications.filter(
    (notification) => notification.type === 'Rejected'
  ).length

  const getNotificationStyle = (type) => {
    if (type === 'Accepted') {
      return {
        icon: CheckCircle2,
        badge: 'bg-green-100 text-green-700',
        iconBg: 'bg-green-100 text-green-700',
        label: 'Accepted',
      }
    }

    if (type === 'Rejected') {
      return {
        icon: XCircle,
        badge: 'bg-red-100 text-red-700',
        iconBg: 'bg-red-100 text-red-700',
        label: 'Rejected',
      }
    }

    return {
      icon: Bell,
      badge: 'bg-blue-100 text-blue-700',
      iconBg: 'bg-blue-100 text-blue-700',
      label: type || 'Update',
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-4 flex items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-700 flex items-center justify-center shadow-md shadow-blue-200">
              <Globe className="text-white" size={24} />
            </div>

            <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-blue-700">
              GlobalTrade<span className="text-slate-800">Hub</span>
            </h1>
          </div>

          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition"
          >
            <ArrowLeft size={17} />
            <span className="hidden sm:inline">Dashboard</span>
          </button>

        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-5 md:px-8 py-10 md:py-14">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">

          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-xs font-bold tracking-widest mb-4">
              <Sparkles size={15} />
              ACTIVITY CENTER
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Notifications
            </h2>

            <p className="text-slate-500 mt-3 max-w-xl">
              Stay informed about your product inquiries and marketplace
              activity.
            </p>
          </div>

          <button
            onClick={fetchNotifications}
            disabled={loading}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold hover:bg-blue-50 hover:text-blue-700 transition disabled:opacity-50"
          >
            <RefreshCw size={17} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Notifications
                </p>
                <h3 className="text-3xl font-extrabold text-slate-900 mt-2">
                  {notifications.length}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                <Bell size={23} />
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Unread Notifications
                </p>
                <h3 className="text-3xl font-extrabold text-blue-700 mt-2">
                  {unreadCount}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
                <BellRing size={23} />
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Accepted Inquiries
                </p>
                <h3 className="text-3xl font-extrabold text-green-600 mt-2">
                  {acceptedCount}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-green-50 text-green-700 flex items-center justify-center">
                <CheckCircle2 size={23} />
              </div>
            </div>
          </div>

        </div>

        {/* Notification List */}
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">

          <div className="flex items-center justify-between gap-4 px-6 md:px-8 py-6 border-b border-slate-100">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Recent Activity
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Your latest marketplace updates
              </p>
            </div>

            <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-2 rounded-full">
              {notifications.length} Updates
            </span>
          </div>

          <div className="p-5 md:p-7">

            {/* Loading */}
            {loading && (
              <div className="py-16 text-center">
                <RefreshCw size={34} className="text-blue-600 animate-spin mx-auto" />
                <p className="text-slate-500 mt-4 font-medium">
                  Loading notifications...
                </p>
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="py-12 text-center">
                <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
                  <XCircle size={30} />
                </div>

                <h3 className="text-lg font-bold text-slate-800 mt-5">
                  Unable to load notifications
                </h3>

                <p className="text-slate-500 mt-2">{error}</p>

                <button
                  onClick={fetchNotifications}
                  className="mt-5 px-6 py-3 rounded-xl bg-blue-700 text-white font-semibold hover:bg-blue-800 transition"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && notifications.length === 0 && (
              <div className="py-16 text-center">
                <div className="w-20 h-20 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                  <Inbox size={38} />
                </div>

                <h3 className="text-xl font-bold text-slate-800 mt-6">
                  No notifications yet
                </h3>

                <p className="text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
                  You're all caught up! You'll see updates here when suppliers
                  respond to your inquiries.
                </p>
              </div>
            )}

            {/* Notification Cards */}
            {!loading && !error && notifications.length > 0 && (
              <div className="space-y-4">

                {notifications.map((notification) => {
                  const style = getNotificationStyle(notification.type)
                  const NotificationIcon = style.icon

                  return (
                    <div
                      key={notification._id}
                      className={`relative border rounded-2xl p-5 md:p-6 transition hover:shadow-md ${
                        notification.isRead
                          ? 'bg-white border-slate-200'
                          : 'bg-blue-50/70 border-blue-200'
                      }`}
                    >
                      {!notification.isRead && (
                        <span className="absolute top-5 right-5 w-2.5 h-2.5 rounded-full bg-blue-600" />
                      )}

                      <div className="flex items-start gap-4">

                        <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center ${style.iconBg}`}>
                          <NotificationIcon size={23} />
                        </div>

                        <div className="flex-1 min-w-0 pr-3">

                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${style.badge}`}>
                              {style.label}
                            </span>

                            {!notification.isRead && (
                              <span className="text-xs font-semibold text-blue-700">
                                New
                              </span>
                            )}
                          </div>

                          <p className="text-slate-800 font-medium mt-3 leading-relaxed">
                            {notification.message}
                          </p>

                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-3">
                            <Clock size={14} />
                            {notification.createdAt
                              ? new Date(notification.createdAt).toLocaleString()
                              : 'Date unavailable'}
                          </div>

                        </div>

                        {!notification.isRead && (
                          <button
                            onClick={() => markAsRead(notification._id)}
                            disabled={markingId === notification._id}
                            className="shrink-0 flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900 disabled:opacity-50 transition"
                          >
                            <Check size={16} />
                            <span className="hidden sm:inline">
                              {markingId === notification._id
                                ? 'Saving...'
                                : 'Mark as read'}
                            </span>
                          </button>
                        )}

                      </div>
                    </div>
                  )
                })}

              </div>
            )}

          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-7 flex items-start gap-3 px-2 text-sm text-slate-500">
          <ShieldCheck size={18} className="text-blue-600 shrink-0 mt-0.5" />
          <p>
            Your notifications help you keep track of updates related to your
            marketplace inquiries.
          </p>
        </div>

      </main>

      <footer className="border-t border-slate-200 bg-white mt-10">
        <div className="max-w-7xl mx-auto px-5 py-7 text-center">
          <p className="text-sm text-slate-500">
            © 2026 Global Trade Hub. All rights reserved.
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Connecting businesses. Creating opportunities.
          </p>
        </div>
      </footer>

    </div>
  )
}

export default Notifications
