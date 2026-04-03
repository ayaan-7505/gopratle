import React from 'react'

interface Step3Props {
  formData: any
  handleInputChange: (field: string, value: any) => void
}

export default function Step3CategorySpecific({
  formData,
  handleInputChange,
}: Step3Props) {
  const handleAvailabilityChange = (day: string) => {
    const currentAvailability = formData.crewAvailability || []
    const updatedAvailability = currentAvailability.includes(day)
      ? currentAvailability.filter((d: string) => d !== day)
      : [...currentAvailability, day]
    handleInputChange('crewAvailability', updatedAvailability)
  }

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', color: '#4f46e5' }}>
        Step 3: Additional Requirements
      </h2>

      {formData.hiringFor === 'eventPlanner' && (
        <>
          <div className="form-group">
            <label htmlFor="plannerBudget">
              Estimated Budget Range <span>*</span>
            </label>
            <select
              id="plannerBudget"
              value={formData.plannerBudget}
              onChange={(e) => handleInputChange('plannerBudget', e.target.value)}
              required
            >
              <option value="">Select budget range</option>
              <option value="5k-10k">$5,000 - $10,000</option>
              <option value="10k-25k">$10,000 - $25,000</option>
              <option value="25k-50k">$25,000 - $50,000</option>
              <option value="50k-100k">$50,000 - $100,000</option>
              <option value="100k+">$100,000+</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="plannerNotes">Additional Notes</label>
            <textarea
              id="plannerNotes"
              placeholder="Any additional requirements or notes..."
              rows={4}
              style={{ resize: 'vertical' }}
              onChange={(e) => handleInputChange('plannerNotes', e.target.value)}
            />
          </div>
        </>
      )}

      {formData.hiringFor === 'performer' && (
        <>
          <div className="form-group">
            <label>
              Equipment/Support Needed <span>*</span>
            </label>
            <div className="checkbox-group">
              {[
                { value: 'sound-system', label: 'Sound System' },
                { value: 'lighting', label: 'Lighting' },
                { value: 'stage', label: 'Stage' },
                { value: 'dressing-room', label: 'Dressing Room' },
                { value: 'greenroom', label: 'Green Room' },
                { value: 'parking', label: 'Dedicated Parking' },
                { value: 'accommodation', label: 'Accommodation' },
                { value: 'catering', label: 'Catering' },
              ].map((item) => (
                <div key={item.value} className="checkbox-option">
                  <input
                    type="checkbox"
                    id={item.value}
                    value={item.value}
                    checked={
                      formData.performerEquipment && formData.performerEquipment.includes(item.value)
                    }
                    onChange={(e) => {
                      const current = formData.performerEquipment || []
                      const updated = current.includes(item.value)
                        ? current.filter((v: string) => v !== item.value)
                        : [...current, item.value]
                      handleInputChange('performerEquipment', updated)
                    }}
                  />
                  <label htmlFor={item.value}>{item.label}</label>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="performerFee">Performance Fee/Rate</label>
            <input
              type="text"
              id="performerFee"
              placeholder="E.g., $500 per hour, $2000 for event, etc."
              onChange={(e) => handleInputChange('performerFee', e.target.value)}
            />
          </div>
        </>
      )}

      {formData.hiringFor === 'crew' && (
        <>
          <div className="form-group">
            <label>
              Availability <span>*</span>
            </label>
            <div className="checkbox-group">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                <div key={day} className="checkbox-option">
                  <input
                    type="checkbox"
                    id={`day-${day}`}
                    checked={formData.crewAvailability && formData.crewAvailability.includes(day)}
                    onChange={() => handleAvailabilityChange(day)}
                  />
                  <label htmlFor={`day-${day}`}>{day}</label>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="crewShifts">Shift Time Preference</label>
            <select
              id="crewShifts"
              onChange={(e) => handleInputChange('crewShifts', e.target.value)}
            >
              <option value="">Select shift</option>
              <option value="morning">Morning (6 AM - 2 PM)</option>
              <option value="afternoon">Afternoon (2 PM - 10 PM)</option>
              <option value="evening">Evening (10 PM - 6 AM)</option>
              <option value="flexible">Flexible</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="crewHourly">Hourly Rate</label>
            <input
              type="text"
              id="crewHourly"
              placeholder="E.g., $15/hour, $20/hour, etc."
              onChange={(e) => handleInputChange('crewHourly', e.target.value)}
            />
          </div>
        </>
      )}
    </div>
  )
}
