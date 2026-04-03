import React from 'react'

interface Step4Props {
  formData: any
}

export default function Step4Submission({ formData }: Step4Props) {
  const getCategoryName = () => {
    switch (formData.hiringFor) {
      case 'eventPlanner':
        return 'Event Planner'
      case 'performer':
        return 'Performer'
      case 'crew':
        return 'Crew'
      default:
        return 'Unknown'
    }
  }

  const getDateDisplay = () => {
    if (formData.dateType === 'single') {
      return formData.eventDate ? new Date(formData.eventDate).toLocaleDateString() : 'N/A'
    } else {
      const start = formData.startDate ? new Date(formData.startDate).toLocaleDateString() : 'N/A'
      const end = formData.endDate ? new Date(formData.endDate).toLocaleDateString() : 'N/A'
      return `${start} to ${end}`
    }
  }

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', color: '#4f46e5' }}>
        Step 4: Review & Submit
      </h2>

      <div
        style={{
          backgroundColor: '#f3f4f6',
          padding: '1.5rem',
          borderRadius: '8px',
          marginBottom: '1.5rem',
        }}
      >
        <h3 style={{ marginBottom: '1rem', color: '#1f2937', fontSize: '1.1rem' }}>
          Summary
        </h3>

        <div style={{ display: 'grid', gap: '1rem' }}>
          {/* Event Info */}
          <div>
            <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
              Event Name
            </p>
            <p style={{ color: '#1f2937', fontSize: '1rem', fontWeight: '500' }}>
              {formData.eventName}
            </p>
          </div>

          <div>
            <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
              Event Type
            </p>
            <p style={{ color: '#1f2937', fontSize: '1rem', fontWeight: '500' }}>
              {formData.eventType.charAt(0).toUpperCase() + formData.eventType.slice(1)}
            </p>
          </div>

          <div>
            <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
              Date(s)
            </p>
            <p style={{ color: '#1f2937', fontSize: '1rem', fontWeight: '500' }}>
              {getDateDisplay()}
            </p>
          </div>

          <div>
            <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
              Location
            </p>
            <p style={{ color: '#1f2937', fontSize: '1rem', fontWeight: '500' }}>
              {formData.location}
            </p>
          </div>

          {formData.venue && (
            <div>
              <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                Venue
              </p>
              <p style={{ color: '#1f2937', fontSize: '1rem', fontWeight: '500' }}>
                {formData.venue}
              </p>
            </div>
          )}

          {/* Hiring Category */}
          <div
            style={{
              borderTop: '1px solid #e5e7eb',
              paddingTop: '1rem',
              marginTop: '0.5rem',
            }}
          >
            <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
              Hiring for
            </p>
            <p
              style={{
                color: '#fff',
                fontSize: '0.875rem',
                fontWeight: '600',
                backgroundColor: '#4f46e5',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                display: 'inline-block',
              }}
            >
              {getCategoryName()}
            </p>
          </div>

          {/* Category-specific Info */}
          {formData.hiringFor === 'eventPlanner' && (
            <>
              <div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                  Position
                </p>
                <p style={{ color: '#1f2937', fontSize: '1rem', fontWeight: '500' }}>
                  {formData.planerPosition}
                </p>
              </div>

              <div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                  Experience
                </p>
                <p style={{ color: '#1f2937', fontSize: '1rem', fontWeight: '500' }}>
                  {formData.plannerExperience}
                </p>
              </div>

              <div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                  Budget Range
                </p>
                <p style={{ color: '#1f2937', fontSize: '1rem', fontWeight: '500' }}>
                  {formData.plannerBudget}
                </p>
              </div>
            </>
          )}

          {formData.hiringFor === 'performer' && (
            <>
              <div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                  Genre
                </p>
                <p style={{ color: '#1f2937', fontSize: '1rem', fontWeight: '500' }}>
                  {formData.performerGenre}
                </p>
              </div>

              <div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                  Experience
                </p>
                <p style={{ color: '#1f2937', fontSize: '1rem', fontWeight: '500' }}>
                  {formData.performerExperience}
                </p>
              </div>

              {formData.performerEquipment && formData.performerEquipment.length > 0 && (
                <div>
                  <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                    Equipment Needed
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {formData.performerEquipment.map((item: string) => (
                      <span
                        key={item}
                        style={{
                          backgroundColor: '#dbeafe',
                          color: '#0369a1',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '4px',
                          fontSize: '0.875rem',
                        }}
                      >
                        {item.replace('-', ' ')}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {formData.hiringFor === 'crew' && (
            <>
              <div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                  Role
                </p>
                <p style={{ color: '#1f2937', fontSize: '1rem', fontWeight: '500' }}>
                  {formData.crewRole}
                </p>
              </div>

              <div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                  Experience Level
                </p>
                <p style={{ color: '#1f2937', fontSize: '1rem', fontWeight: '500' }}>
                  {formData.crewExperience}
                </p>
              </div>

              {formData.crewAvailability && formData.crewAvailability.length > 0 && (
                <div>
                  <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                    Available Days
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {formData.crewAvailability.map((day: string) => (
                      <span
                        key={day}
                        style={{
                          backgroundColor: '#dbeafe',
                          color: '#0369a1',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '4px',
                          fontSize: '0.875rem',
                        }}
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <div
        style={{
          backgroundColor: '#f0fdf4',
          border: '1px solid #bbf7d0',
          padding: '1rem',
          borderRadius: '8px',
          color: '#166534',
          fontSize: '0.875rem',
        }}
      >
        <p style={{ marginBottom: '0.5rem' }}>
          <strong>Ready to submit?</strong>
        </p>
        <p>
          Click the Submit button below to post your requirement. You'll receive a confirmation
          email with your posting details.
        </p>
      </div>
    </div>
  )
}
