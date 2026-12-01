
import { useEffect, useState } from 'react'

function ViewInquiries({ onBack }) {
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState('')

  const token = localStorage.getItem('token')

  const fetchInquiries = async () => {
    try {
      const response = await fetch('http://127.0.0.1:5000/api/inquiries/all', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch inquiries')
      }

      setInquiries(data)
    } catch (err) {
      setError(err.message)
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
        `http://127.0.0.1:5000/api/inquiries/${id}/status`,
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
      console.log('Server response:', responseText)

      const data = responseText ? JSON.parse(responseText) : {}

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update inquiry')
      }

      setInquiries((previous) =>
        previous.map((inquiry) =>
          inquiry._id === id
            ? { ...inquiry, status: data.inquiry.status }
            : inquiry
        )
      )
    } catch (err) {
      setError(err.message)
    } finally {
      setUpdatingId('')
    }
  }

  const getStatusStyle = (status) => {
    if (status === 'Accepted') {
      return 'bg-green-100 text-green-700'
    }

    if (status === 'Rejected') {
      return 'bg-red-100 text-red-700'
    }

    return 'bg-yellow-100 text-yellow-700'
  }

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-600">
        Loading inquiries...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-5xl">

        <button
          onClick={onBack}
          className="mb-6 rounded-lg bg-gray-200 px-4 py-2 hover:bg-gray-300"
        >
          ← Back
        </button>

        <h1 className="mb-2 text-3xl font-bold text-gray-800">
          Received Inquiries
        </h1>

        <p className="mb-6 text-gray-600">
          Manage inquiries from buyers and update their status.
        </p>

        {error && (
          <div className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
            {error}
          </div>
        )}

        {inquiries.length === 0 ? (
          <div className="rounded-xl bg-white p-8 text-center shadow">
            <h2 className="text-xl font-semibold text-gray-700">
              No inquiries yet
            </h2>
            <p className="mt-2 text-gray-500">
              Buyer inquiries for your products will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {inquiries.map((inquiry) => (
              <div
                key={inquiry._id}
                className="rounded-xl border bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-bold text-gray-800">
                    {inquiry.productName}
                  </h2>

                  <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${getStatusStyle(
                      inquiry.status || 'Pending'
                    )}`}
                  >
                    {inquiry.status || 'Pending'}
                  </span>
                </div>

                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>Buyer:</strong> {inquiry.buyerName}
                  </p>

                  <p>
                    <strong>Email:</strong> {inquiry.buyerEmail}
                  </p>

                  <p>
                    <strong>Message:</strong> {inquiry.message}
                  </p>

                  <p className="text-sm text-gray-500">
                    <strong>Date:</strong>{' '}
                    {inquiry.createdAt
                      ? new Date(inquiry.createdAt).toLocaleString()
                      : 'N/A'}
                  </p>
                </div>

                {inquiry.status !== 'Accepted' &&
                  inquiry.status !== 'Rejected' && (
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        disabled={updatingId === inquiry._id}
                        onClick={() =>
                          updateStatus(inquiry._id, 'Accepted')
                        }
                        className="rounded-lg bg-green-600 px-5 py-2 text-white hover:bg-green-700 disabled:opacity-50"
                      >
                        {updatingId === inquiry._id
                          ? 'Updating...'
                          : '✓ Accept Inquiry'}
                      </button>

                      <button
                        disabled={updatingId === inquiry._id}
                        onClick={() =>
                          updateStatus(inquiry._id, 'Rejected')
                        }
                        className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700 disabled:opacity-50"
                      >
                        ✕ Reject Inquiry
                      </button>
                    </div>
                  )}

                {inquiry.status === 'Accepted' && (
                  <p className="mt-4 font-medium text-green-700">
                    ✓ You accepted this inquiry.
                  </p>
                )}

                {inquiry.status === 'Rejected' && (
                  <p className="mt-4 font-medium text-red-700">
                    ✕ You rejected this inquiry.
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ViewInquiries
