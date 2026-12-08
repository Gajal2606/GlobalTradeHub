
import { useEffect, useState } from 'react'

function BusinessProfile({ onBack }) {
  const savedUser = JSON.parse(localStorage.getItem('user') || '{}')
  const userId = savedUser._id || savedUser.id
  const token = localStorage.getItem('token')

  const storageKey = `businessProfile_${userId || savedUser.email || 'user'}`

  const [profile, setProfile] = useState({
    businessName: '',
    role: savedUser.role || '',
    email: savedUser.email || '',
    country: '',
    phone: '',
    description: '',
  })

  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const cachedProfile = JSON.parse(
          localStorage.getItem(storageKey) || '{}'
        )

        if (cachedProfile.businessName) {
          setProfile((prev) => ({ ...prev, ...cachedProfile }))
        }

        if (!userId || !token) {
          setLoading(false)
          return
        }

        const response = await fetch(
          `http://https://global-trade-hub-4amd.onrender.com/api/business-profiles/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        if (response.ok) {
          const data = await response.json()
          setProfile((prev) => ({ ...prev, ...data }))
          localStorage.setItem(storageKey, JSON.stringify(data))
        }
      } catch (err) {
        console.error('Profile fetch error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')

    try {
      const response = await fetch(
        'http://https://global-trade-hub-4amd.onrender.com/api/business-profiles',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(profile),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save profile')
      }

      const savedProfile = data.profile
      setProfile((prev) => ({ ...prev, ...savedProfile }))
      localStorage.setItem(storageKey, JSON.stringify(savedProfile))

      setMessage('Business profile saved successfully!')
    } catch (err) {
      console.error(err)
      setError(err.message || 'Failed to save business profile')
    }
  }

  if (loading) {
    return <div style={{ padding: 30 }}>Loading Business Profile...</div>
  }

  return (
    <div style={{ maxWidth: 700, margin: '30px auto', padding: 20 }}>
      <button onClick={onBack} style={{ marginBottom: 20 }}>
        ← Back to Dashboard
      </button>

      <h1>Business Profile</h1>
      <p>Manage your business information.</p>

      {message && (
        <p style={{ color: 'green' }}>{message}</p>
      )}

      {error && (
        <p style={{ color: 'red' }}>{error}</p>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 15 }}>
          <label>Business Name</label>
          <input
            name="businessName"
            value={profile.businessName}
            onChange={handleChange}
            required
            style={inputStyle}
            placeholder="Enter business name"
          />
        </div>

        <div style={{ marginBottom: 15 }}>
          <label>Business Role</label>
          <select
            name="role"
            value={profile.role}
            onChange={handleChange}
            required
            style={inputStyle}
          >
            <option value="">Select Role</option>
            <option value="manufacturer">Manufacturer</option>
            <option value="dealer">Dealer</option>
            <option value="distributor">Distributor</option>
          </select>
        </div>

        <div style={{ marginBottom: 15 }}>
          <label>Email</label>
          <input
            name="email"
            type="email"
            value={profile.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: 15 }}>
          <label>Country</label>
          <input
            name="country"
            value={profile.country}
            onChange={handleChange}
            required
            style={inputStyle}
            placeholder="Enter country"
          />
        </div>

        <div style={{ marginBottom: 15 }}>
          <label>Phone</label>
          <input
            name="phone"
            value={profile.phone}
            onChange={handleChange}
            style={inputStyle}
            placeholder="Enter phone number"
          />
        </div>

        <div style={{ marginBottom: 15 }}>
          <label>Business Description</label>
          <textarea
            name="description"
            value={profile.description}
            onChange={handleChange}
            style={{ ...inputStyle, minHeight: 120 }}
            placeholder="Describe your business"
          />
        </div>

        <button type="submit" style={buttonStyle}>
          Save Business Profile
        </button>
      </form>
    </div>
  )
}

const inputStyle = {
  display: 'block',
  width: '100%',
  padding: 12,
  marginTop: 6,
  border: '1px solid #ccc',
  borderRadius: 8,
  boxSizing: 'border-box',
}

const buttonStyle = {
  padding: '12px 20px',
  background: '#2563eb',
  color: 'white',
  border: 'none',
  borderRadius: 8,
  cursor: 'pointer',
}

export default BusinessProfile
