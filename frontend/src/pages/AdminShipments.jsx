
import { useEffect, useState } from 'react'

function AdminShipments({ onBack }) {
  const [shipments, setShipments] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({
    orderId: '',
    trackingId: '',
    dealerEmail: '',
    productName: '',
    origin: '',
    destination: '',
    transportMethod: 'Road',
    dispatchDate: '',
    expectedDelivery: '',
  })

  const token = localStorage.getItem('token')
  const API = 'https://global-trade-hub-4amd.onrender.com/api/shipments'

  const fetchShipments = async () => {
    try {
      const response = await fetch(`${API}/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not load shipments')
      }

      setShipments(Array.isArray(data) ? data : [])
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchShipments()
  }, [])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')

    try {
      const response = await fetch(API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create shipment')
      }

      setMessage('Shipment created successfully!')

      setForm({
        orderId: '',
        trackingId: '',
        dealerEmail: '',
        productName: '',
        origin: '',
        destination: '',
        transportMethod: 'Road',
        dispatchDate: '',
        expectedDelivery: '',
      })

      fetchShipments()
    } catch (error) {
      setMessage(error.message)
    }
  }

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`${API}/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Status update failed')
      }

      setMessage('Shipment status updated!')
      fetchShipments()
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 p-5 md:p-10">

      <div className="max-w-7xl mx-auto">

        <button
          onClick={onBack}
          className="mb-6 bg-slate-800 text-white px-5 py-2 rounded-lg hover:bg-slate-700"
        >
          ← Back to Dashboard
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Shipment Management
          </h1>
          <p className="text-slate-500 mt-2">
            Create shipments and manage delivery tracking.
          </p>
        </div>

        {message && (
          <div className="mb-5 p-3 rounded-lg bg-blue-100 text-blue-800">
            {message}
          </div>
        )}

        {/* Create Shipment */}
        <div className="bg-white rounded-2xl shadow p-6 mb-10">

          <h2 className="text-xl font-bold mb-6">
            Create New Shipment
          </h2>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">

            {[
              ['orderId', 'Order ID'],
              ['trackingId', 'Tracking ID'],
              ['dealerEmail', 'Dealer Email'],
              ['productName', 'Product Name'],
              ['origin', 'Origin'],
              ['destination', 'Destination'],
            ].map(([name, label]) => (
              <div key={name}>
                <label className="block text-sm font-semibold mb-2">
                  {label}
                </label>
                <input
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg p-3 outline-blue-500"
                  placeholder={`Enter ${label}`}
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-semibold mb-2">
                Transport Method
              </label>
              <select
                name="transportMethod"
                value={form.transportMethod}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              >
                <option value="Road">Road</option>
                <option value="Air">Air</option>
                <option value="Sea">Sea</option>
                <option value="Rail">Rail</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Dispatch Date
              </label>
              <input
                type="date"
                name="dispatchDate"
                value={form.dispatchDate}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Expected Delivery
              </label>
              <input
                type="date"
                name="expectedDelivery"
                value={form.expectedDelivery}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800"
              >
                Create Shipment
              </button>
            </div>

          </form>
        </div>

        {/* Shipment List */}
        <div className="bg-white rounded-2xl shadow p-6">

          <h2 className="text-xl font-bold mb-6">
            All Shipments
          </h2>

          {loading ? (
            <p>Loading shipments...</p>
          ) : shipments.length === 0 ? (
            <p className="text-slate-500">
              No shipments available yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">

                <thead>
                  <tr className="bg-slate-100">
                    <th className="p-3">Tracking ID</th>
                    <th className="p-3">Product</th>
                    <th className="p-3">Dealer</th>
                    <th className="p-3">Route</th>
                    <th className="p-3">Transport</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {shipments.map((shipment) => (
                    <tr key={shipment._id} className="border-b">

                      <td className="p-3 font-semibold">
                        {shipment.trackingId}
                      </td>

                      <td className="p-3">
                        {shipment.productName}
                      </td>

                      <td className="p-3">
                        {shipment.dealer?.email || 'N/A'}
                      </td>

                      <td className="p-3">
                        {shipment.origin} → {shipment.destination}
                      </td>

                      <td className="p-3">
                        {shipment.transportMethod}
                      </td>

                      <td className="p-3">
                        <select
                          value={shipment.status}
                          onChange={(e) =>
                            updateStatus(shipment._id, e.target.value)
                          }
                          className="border rounded-lg p-2"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Dispatched">Dispatched</option>
                          <option value="In Transit">In Transit</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

export default AdminShipments
