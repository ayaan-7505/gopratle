import React from 'react'

interface Step1Props {
  formData: any
  handleInputChange: (field: string, value: any) => void
}

export default function Step1EventBasics({
  formData,
  handleInputChange,
}: Step1Props) {
  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', color: '#4f46e5' }}>
        Step 1: Event Basics
      </h2>

      <div className="form-group">
        <label htmlFor="eventName">
          Event Name <span>*</span>
        </label>
        <input
          type="text"
          id="eventName"
          placeholder="Enter event name (e.g., Annual Gala 2024)"
          value={formData.eventName}
          onChange={(e) => handleInputChange('eventName', e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="eventType">
          Event Type <span>*</span>
        </label>
        <select
          id="eventType"
          value={formData.eventType}
          onChange={(e) => handleInputChange('eventType', e.target.value)}
          required
        >
          <option value="conference">Conference</option>
          <option value="wedding">Wedding</option>
          <option value="concert">Concert</option>
          <option value="festival">Festival</option>
          <option value="exhibition">Exhibition</option>
          <option value="corporate">Corporate Event</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="form-group">
        <label>
          Date Selection <span>*</span>
        </label>
        <div className="radio-group">
          <div className="radio-option">
            <input
              type="radio"
              id="singleDate"
              name="dateType"
              value="single"
              checked={formData.dateType === 'single'}
              onChange={(e) => handleInputChange('dateType', e.target.value)}
            />
            <label htmlFor="singleDate">Single Date</label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="dateRange"
              name="dateType"
              value="range"
              checked={formData.dateType === 'range'}
              onChange={(e) => handleInputChange('dateType', e.target.value)}
            />
            <label htmlFor="dateRange">Date Range</label>
          </div>
        </div>

        {formData.dateType === 'single' && (
          <div className="form-group" style={{ marginTop: '1rem' }}>
            <input
              type="date"
              value={formData.eventDate}
              onChange={(e) => handleInputChange('eventDate', e.target.value)}
              required
            />
          </div>
        )}

        {formData.dateType === 'range' && (
          <div style={{ marginTop: '1rem' }}>
            <div className="form-group">
              <label htmlFor="startDate">Start Date <span>*</span></label>
              <input
                type="date"
                id="startDate"
                value={formData.startDate}
                onChange={(e) => handleInputChange('startDate', e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="endDate">End Date <span>*</span></label>
              <input
                type="date"
                id="endDate"
                value={formData.endDate}
                onChange={(e) => handleInputChange('endDate', e.target.value)}
                required
              />
            </div>
          </div>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="location">
          Location <span>*</span>
        </label>
        <input
          type="text"
          id="location"
          placeholder="Enter event location (e.g., New York, NY)"
          value={formData.location}
          onChange={(e) => handleInputChange('location', e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="venue">Venue (Optional)</label>
        <input
          type="text"
          id="venue"
          placeholder="Enter venue name (optional)"
          value={formData.venue}
          onChange={(e) => handleInputChange('venue', e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>
          What are you hiring for? <span>*</span>
        </label>
        <div className="radio-group">
          <div className="radio-option">
            <input
              type="radio"
              id="plannerOption"
              name="hiringFor"
              value="eventPlanner"
              checked={formData.hiringFor === 'eventPlanner'}
              onChange={(e) => handleInputChange('hiringFor', e.target.value)}
            />
            <label htmlFor="plannerOption">
              <strong>Event Planner</strong>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: '0.25rem 0 0 0' }}>
                For overall event planning and coordination
              </p>
            </label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="performerOption"
              name="hiringFor"
              value="performer"
              checked={formData.hiringFor === 'performer'}
              onChange={(e) => handleInputChange('hiringFor', e.target.value)}
            />
            <label htmlFor="performerOption">
              <strong>Performer</strong>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: '0.25rem 0 0 0' }}>
                Musicians, artists, or entertainers
              </p>
            </label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="crewOption"
              name="hiringFor"
              value="crew"
              checked={formData.hiringFor === 'crew'}
              onChange={(e) => handleInputChange('hiringFor', e.target.value)}
            />
            <label htmlFor="crewOption">
              <strong>Crew</strong>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: '0.25rem 0 0 0' }}>
                Technical, setup, or support staff
              </p>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}
