
import { useEffect, useState } from 'react'

function MyInquiries({ onBack }) {
  const token = localStorage.getItem('token')

  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchMyInquiries = async () => {
      try {
        const response = await fetch(
          'http://127.0.0.1:5000/api/inquiries/my',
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

        setInquiries(data)
      } catch (err) {
        setError(err.message || 'Unable to load inquiries')
      } finally {
        setLoading(false)
      }
    }

    fetchMyInquiries()
  }, [token])

  const getStatusStyle = (status) => {
    if (status === 'Accepted') {
      return 'bg-green-100 text-green-700'
    }

    if (status === 'Rejected') {
      return 'bg-red-100 text-red-700'
    }

    return 'bg-yellow-100 text-yellow-700'
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b px-6 md:px-12 py-5 flex justify-between items-center">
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

      {/* Heading */}
      <section className="bg-slate-900 text-white px-6 md:px-16 py-14">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-300 font-semibold tracking-wider">
            BUYER DASHBOARD
          </p>

          <h2 className="text-4xl font-bold mt-4">
            My Inquiries
          </h2>

          <p className="text-slate-300 mt-4">
            Track the status of your requests to suppliers.
          </p>
        </div>
      </section>

      {/* Inquiry list */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-12">
        {loading && (
          <p className="text-center text-slate-500 py-12">
            Loading your inquiries...
          </p>
        )}

        {error && (
          <p className="text-center text-red-600 py-12">
            {error}
          </p>
        )}

        {!loading && !error && inquiries.length === 0 && (
          <div className="bg-white border rounded-2xl p-12 text-center">
            <div className="text-5xl mb-4">📨</div>

            <h3 className="text-xl font-bold text-slate-800">
              No inquiries yet
            </h3>

            <p className="text-slate-500 mt-2">
              Contact a supplier from the marketplace to see your inquiries here.
            </p>
          </div>
        )}

        {!loading && !error && inquiries.length > 0 && (
          <div className="space-y-6">
            {inquiries.map((inquiry) => (
              <div
                key={inquiry._id}
                className="bg-white border rounded-2xl p-6 md:p-8 shadow-sm"
              >
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">
                      {inquiry.productName}
                    </h3>

                    <p className="text-sm text-slate-500 mt-2">
                      Submitted:{' '}
                      {inquiry.createdAt
                        ? new Date(inquiry.createdAt).toLocaleDateString()
                        : 'Date unavailable'}
                    </p>
                  </div>

                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusStyle(
                      inquiry.status
                    )}`}
                  >
                    {inquiry.status || 'Pending'}
                  </span>
                </div>

                <div className="mt-6">
                  <h4 className="font-semibold text-slate-700">
                    Your Message
                  </h4>

                  <p className="text-slate-600 mt-2 whitespace-pre-wrap">
                    {inquiry.message}
                  </p>
                </div>

                <div className="mt-6 border-t pt-4">
                  <p className="text-sm text-slate-500">
                    <strong>Buyer:</strong> {inquiry.buyerName}
                  </p>

                  <p className="text-sm text-slate-500 mt-1">
                    <strong>Email:</strong> {inquiry.buyerEmail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white text-center py-6">
        <p className="text-slate-400">
          © 2026 Global Trade Hub. Connecting businesses across borders.
        </p>
      </footer>
    </div>
  )
}

export default MyInquiries
