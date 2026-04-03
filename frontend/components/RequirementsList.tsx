'use client'

import { useState, useEffect } from 'react'
import '@/styles/requirementsList.css'

interface Requirement {
  _id: string
  eventName: string
  eventType: string
  location: string
  hiringFor: string
  dateRange: any
  createdAt: string
}

export default function RequirementsList() {
  const [requirements, setRequirements] = useState<Requirement[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editData, setEditData] = useState<any>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

  // Fetch all requirements
  useEffect(() => {
    fetchRequirements()
  }, [])

  const fetchRequirements = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await fetch(`${apiUrl}/api/requirements`)
      if (!response.ok) throw new Error('Failed to fetch requirements')
      const data = await response.json()
      setRequirements(data.data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this requirement?')) return

    try {
      const response = await fetch(`${apiUrl}/api/requirements/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Failed to delete requirement')
      setRequirements(requirements.filter((req) => req._id !== id))
      setSelectedId(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete')
    }
  }

  const handleEditStart = (requirement: Requirement) => {
    setEditingId(requirement._id)
    setEditData({ ...requirement })
  }

  const handleEditChange = (field: string, value: any) => {
    setEditData((prev: any) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleEditSave = async () => {
    if (!editingId) return

    try {
      setIsSubmitting(true)
      const response = await fetch(`${apiUrl}/api/requirements/${editingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editData),
      })

      if (!response.ok) throw new Error('Failed to update requirement')

      const updated = await response.json()
      setRequirements(requirements.map((req) => (req._id === editingId ? updated.data : req)))
      setEditingId(null)
      setEditData(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEditCancel = () => {
    setEditingId(null)
    setEditData(null)
  }

  if (loading) return <div className="requirements-container"><p>Loading requirements...</p></div>

  return (
    <div className="requirements-container">
      <h2>Stored Requirements</h2>
      {error && <div className="error-message">{error}</div>}

      {requirements.length === 0 ? (
        <p className="no-requirements">No requirements found</p>
      ) : (
        <div className="requirements-list">
          {requirements.map((requirement) => (
            <div
              key={requirement._id}
              className={`requirement-item ${selectedId === requirement._id ? 'selected' : ''}`}
              onClick={() => setSelectedId(requirement._id)}
            >
              <div className="requirement-header">
                <h3>{requirement.eventName}</h3>
                <span className="hiring-badge">{requirement.hiringFor}</span>
              </div>
              <div className="requirement-details">
                <p>
                  <strong>Type:</strong> {requirement.eventType}
                </p>
                <p>
                  <strong>Location:</strong> {requirement.location}
                </p>
                <p>
                  <strong>Posted:</strong> {new Date(requirement.createdAt).toLocaleDateString()}
                </p>
              </div>

              {selectedId === requirement._id && (
                <div className="requirement-actions">
                  {editingId === requirement._id ? (
                    <div className="edit-form">
                      <div className="form-group">
                        <label>Event Name:</label>
                        <input
                          type="text"
                          value={editData?.eventName || ''}
                          onChange={(e) => handleEditChange('eventName', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Event Type:</label>
                        <input
                          type="text"
                          value={editData?.eventType || ''}
                          onChange={(e) => handleEditChange('eventType', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Location:</label>
                        <input
                          type="text"
                          value={editData?.location || ''}
                          onChange={(e) => handleEditChange('location', e.target.value)}
                        />
                      </div>
                      <div className="edit-buttons">
                        <button
                          className="btn btn-save"
                          onClick={handleEditSave}
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? 'Saving...' : 'Save'}
                        </button>
                        <button className="btn btn-cancel" onClick={handleEditCancel}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="action-buttons">
                      <button className="btn btn-edit" onClick={() => handleEditStart(requirement)}>
                        Edit
                      </button>
                      <button className="btn btn-delete" onClick={() => handleDelete(requirement._id)}>
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
