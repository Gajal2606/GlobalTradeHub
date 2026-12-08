
import { useEffect, useState } from 'react'

function DealerShipments({ onBack }) {
  const [shipments, setShipments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchShipments = async () => {
      try {
        const token = localStorage.getItem('token')

        const res = await fetch('https://global-trade-hub-4amd.onrender.com/api/shipments/my', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await res.json()

        if (!res.ok) {
          throw new Error(data.message || 'Could not load shipments')
        }

        setShipments(Array.isArray(data) ? data : [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchShipments()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl">
        <button
          onClick={onBack}
          className="mb-6 rounded-lg bg-gray-200 px-4 py-2"
        >
          ← Back to Dashboard
        </button>

        <h1 className="mb-2 text-3xl font-bold text-gray-800">
          My Shipments
        </h1>

        <p className="mb-6 text-gray-600">
          Track your orders and delivery status.
        </p>

        {loading && <p>Loading shipments...</p>}

        {error && (
          <p className="rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        {!loading && !error && shipments.length === 0 && (
          <div className="rounded-xl bg-white p-8 text-center shadow">
            No shipments found.
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          {shipments.map((item) => (
            <div key={item._id} className="rounded-xl bg-white p-6 shadow">
              <h2 className="text-xl font-bold text-indigo-700">
                {item.trackingId}
              </h2>

              <p className="mt-3">Order: {item.orderId}</p>
              <p>Product: {item.productName}</p>
              <p>Origin: {item.origin}</p>
              <p>Destination: {item.destination}</p>
              <p>Transport: {item.transportMethod}</p>
              <p>
                Expected delivery:{' '}
                {item.expectedDelivery
                  ? new Date(item.expectedDelivery).toLocaleDateString()
                  : 'Not available'}
              </p>

              <p className="mt-4 font-bold text-green-700">
                Status: {item.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DealerShipments
