
import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  Globe,
  MessageSquare,
  Inbox,
  Clock,
  CheckCircle2,
  XCircle,
  CalendarDays,
  Mail,
  Package,
  Loader2,
  AlertCircle,
  RefreshCw,
  User,
  Sparkles,
  Check,
  ShieldCheck,
} from 'lucide-react'

function ViewInquiries({ onBack }) {
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState('')

  const token = localStorage.getItem('token')

  const fetchInquiries = async () => {
    try {
      setLoading(true)
      setError('')

      if (!token) {
        throw new Error('Please login first to view received inquiries.')
      }

      const response = await fetch(
        'http://https://global-trade-hub-4amd.onrender.com/api/inquiries/all',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch inquiries')
      }

      setInquiries(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.message || 'Unable to load inquiries.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchInquiries()
  }, [])

  const updateStatus = async (id, status) => {
    try {
      setUpdatingId(id)
      setError('')

      const response = await fetch(
        `http://https://global-trade-hub-4amd.onrender.com/api/inquiries/${id}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      )

      const responseText = await response.text()
      const data = responseText ? JSON.parse(responseText) : {}

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update inquiry')
      }

      setInquiries((previous) =>
        previous.map((inquiry) =>
          inquiry._id === id
            ? {
                ...inquiry,
                status: data.inquiry?.status || status,
              }
            : inquiry
        )
      )
    } catch (err) {
      setError(err.message || 'Unable to update inquiry.')
    } finally {
      setUpdatingId('')
    }
  }

  const pendingCount = inquiries.filter(
    (item) => (item.status || 'Pending').toLowerCase() === 'pending'
  ).length

  const acceptedCount = inquiries.filter(
    (item) => (item.status || '').toLowerCase() === 'accepted'
  ).length

  const rejectedCount = inquiries.filter(
    (item) => (item.status || '').toLowerCase() === 'rejected'
  ).length

  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Date unavailable'
    }

    return parsedDate.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getStatus = (status) => {
    const normalized = (status || 'Pending').toLowerCase()

    if (normalized === 'accepted') {
      return {
        label: 'Accepted',
        style: 'bg-green-50 text-green-700 border-green-200',
        icon: CheckCircle2,
      }
    }

    if (normalized === 'rejected') {
      return {
        label: 'Rejected',
        style: 'bg-red-50 text-red-700 border-red-200',
        icon: XCircle,
      }
    }

    return {
      label: 'Pending',
      style: 'bg-amber-50 text-amber-700 border-amber-200',
      icon: Clock,
    }
  }

  const stats = [
    {
      title: 'Total Inquiries',
      count: inquiries.length,
      icon: MessageSquare,
      style: 'bg-blue-50 text-blue-700',
    },
    {
      title: 'Pending',
      count: pendingCount,
      icon: Clock,
      style: 'bg-amber-50 text-amber-700',
    },
    {
      title: 'Accepted',
      count: acceptedCount,
      icon: CheckCircle2,
      style: 'bg-green-50 text-green-700',
    },
    {
      title: 'Rejected',
      count: rejectedCount,
      icon: XCircle,
      style: 'bg-red-50 text-red-700',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">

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
            <span className="hidden sm:inline">Dashboard</span>
          </button>

        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 px-5 py-14 text-white sm:px-8">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-wider text-blue-200">
            <Sparkles size={15} />
            SELLER WORKSPACE
          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Received Inquiries
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Manage buyer inquiries, review product requests and respond to
            potential business opportunities from one place.
          </p>

          <div className="mt-7 flex items-center gap-3 text-sm text-blue-200">
            <Inbox size={19} />
            <span>Manage your marketplace conversations</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12">

        {/* Statistics */}
        {!loading && !error && (
          <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.style}`}>
                      <Icon size={22} />
                    </div>

                    <span className="text-2xl font-extrabold text-slate-900">
                      {stat.count}
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-semibold text-slate-500">
                    {stat.title}
                  </p>
                </div>
              )
            })}
          </div>
        )}

        {/* Section Heading */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Buyer Requests
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Review and manage inquiries received for your products.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchInquiries}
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
              size={36}
              className="mx-auto animate-spin text-blue-700"
            />
            <p className="mt-4 font-semibold text-slate-700">
              Loading received inquiries...
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Please wait while we retrieve buyer requests.
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-3xl border border-red-200 bg-white p-10 text-center shadow-sm">
            <AlertCircle size={38} className="mx-auto text-red-500" />

            <h3 className="mt-4 text-lg font-bold text-slate-800">
              Unable to load inquiries
            </h3>

            <p className="mt-2 text-sm text-red-600">{error}</p>

            <button
              type="button"
              onClick={fetchInquiries}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              <RefreshCw size={17} />
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && inquiries.length === 0 && (
          <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-700">
              <Inbox size={38} />
            </div>

            <h3 className="mt-6 text-2xl font-extrabold text-slate-800">
              No Inquiries Yet
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
              Buyer inquiries for your listed products will appear here.
              Keep your products updated to attract potential buyers.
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

        {/* Inquiry Cards */}
        {!loading && !error && inquiries.length > 0 && (
          <div className="space-y-5">

            {inquiries.map((inquiry) => {
              const status = getStatus(inquiry.status)
              const StatusIcon = status.icon
              const isUpdating = updatingId === inquiry._id
              const isPending = status.label === 'Pending'

              return (
                <article
                  key={inquiry._id}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
                >
                  <div className="p-6 sm:p-8">

                    {/* Card Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                          <Package size={24} />
                        </div>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Product Inquiry
                          </p>

                          <h4 className="mt-1 text-xl font-extrabold text-slate-900">
                            {inquiry.productName || 'Product'}
                          </h4>

                          <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                            <CalendarDays size={14} />
                            {formatDate(inquiry.createdAt)}
                          </p>
                        </div>
                      </div>

                      <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold ${status.style}`}>
                        <StatusIcon size={15} />
                        {status.label}
                      </span>
                    </div>

                    {/* Buyer Details */}
                    <div className="mt-7 grid gap-4 rounded-2xl bg-slate-50 p-5 sm:grid-cols-2">

                      <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                          Buyer Information
                        </p>

                        <p className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                          <User size={16} className="text-blue-600" />
                          {inquiry.buyerName || 'Not available'}
                        </p>
                      </div>

                      <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                          Contact Email
                        </p>

                        <p className="flex items-center gap-2 break-all text-sm font-semibold text-slate-700">
                          <Mail size={16} className="shrink-0 text-blue-600" />
                          {inquiry.buyerEmail || 'Not available'}
                        </p>
                      </div>

                    </div>

                    {/* Message */}
                    <div className="mt-6">
                      <div className="mb-3 flex items-center gap-2">
                        <MessageSquare size={17} className="text-blue-700" />
                        <h5 className="text-sm font-bold text-slate-700">
                          Buyer's Message
                        </h5>
                      </div>

                      <div className="rounded-2xl border border-slate-100 bg-white p-5">
                        <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">
                          {inquiry.message || 'No message provided.'}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    {isPending && (
                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">

                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() => updateStatus(inquiry._id, 'Accepted')}
                          className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-green-100 transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isUpdating ? (
                            <Loader2 size={17} className="animate-spin" />
                          ) : (
                            <Check size={17} />
                          )}
                          Accept Inquiry
                        </button>

                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() => updateStatus(inquiry._id, 'Rejected')}
                          className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-6 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isUpdating ? (
                            <Loader2 size={17} className="animate-spin" />
                          ) : (
                            <XCircle size={17} />
                          )}
                          Reject Inquiry
                        </button>

                      </div>
                    )}

                    {/* Completed Status */}
                    {!isPending && (
                      <div className={`mt-6 flex items-center gap-3 rounded-xl p-4 ${
                        status.label === 'Accepted'
                          ? 'bg-green-50 text-green-700'
                          : 'bg-red-50 text-red-700'
                      }`}>
                        {status.label === 'Accepted' ? (
                          <CheckCircle2 size={20} />
                        ) : (
                          <XCircle size={20} />
                        )}

                        <p className="text-sm font-semibold">
                          {status.label === 'Accepted'
                            ? 'You have accepted this buyer inquiry.'
                            : 'You have rejected this buyer inquiry.'}
                        </p>
                      </div>
                    )}

                  </div>
                </article>
              )
            })}

          </div>
        )}

        {/* Footer Note */}
        <div className="mt-8 flex items-start gap-3 px-2 text-sm text-slate-500">
          <ShieldCheck size={18} className="mt-0.5 shrink-0 text-blue-600" />
          <p>
            Review buyer details carefully before accepting or rejecting an
            inquiry. Your status updates are saved through your existing
            backend API.
          </p>
        </div>

      </main>

      {/* Footer */}
      <footer className="mt-10 bg-slate-950 px-5 py-7 text-center text-sm text-slate-400">
        <div className="mb-2 flex items-center justify-center gap-2 text-white">
          <Globe size={17} className="text-blue-400" />
          <span className="font-bold">GlobalTradeHub</span>
        </div>
        © 2026 Global Trade Hub. Connecting businesses across borders.
      </footer>

    </div>
  )
}

export default ViewInquiries
