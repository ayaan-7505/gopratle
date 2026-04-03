import React from 'react'

interface Step2Props {
  formData: any
  handleInputChange: (field: string, value: any) => void
}

export default function Step2CategorySpecific({
  formData,
  handleInputChange,
}: Step2Props) {
  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', color: '#4f46e5' }}>
        Step 2: {formData.hiringFor === 'eventPlanner' 
          ? 'Event Planner Details' 
          : formData.hiringFor === 'performer' 
          ? 'Performer Details' 
          : 'Crew Details'}
      </h2>

      {formData.hiringFor === 'eventPlanner' && (
        <>
          <div className="form-group">
            <label htmlFor="plannerPosition">
              Position/Title <span>*</span>
            </label>
            <select
              id="plannerPosition"
              value={formData.planerPosition}
              onChange={(e) => handleInputChange('planerPosition', e.target.value)}
              required
            >
              <option value="">Select a position</option>
              <option value="lead">Lead Event Planner</option>
              <option value="coordinator">Event Coordinator</option>
              <option value="assistant">Assistant Planner</option>
              <option value="specialist">Specialist (Logistics/Vendor Mgmt)</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="plannerExperience">
              Years of Experience <span>*</span>
            </label>
            <select
              id="plannerExperience"
              value={formData.plannerExperience}
              onChange={(e) => handleInputChange('plannerExperience', e.target.value)}
              required
            >
              <option value="">Select experience level</option>
              <option value="0-2">0-2 years</option>
              <option value="2-5">2-5 years</option>
              <option value="5-10">5-10 years</option>
              <option value="10+">10+ years</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="plannerSkills">Key Skills/Expertise</label>
            <textarea
              id="plannerSkills"
              placeholder="Describe required expertise (e.g., vendor management, budget planning, timeline coordination)"
              rows={4}
              style={{ resize: 'vertical' }}
              onChange={(e) => handleInputChange('plannerSkills', e.target.value)}
            />
          </div>
        </>
      )}

      {formData.hiringFor === 'performer' && (
        <>
          <div className="form-group">
            <label htmlFor="performerGenre">
              Performance Genre/Type <span>*</span>
            </label>
            <select
              id="performerGenre"
              value={formData.performerGenre}
              onChange={(e) => handleInputChange('performerGenre', e.target.value)}
              required
            >
              <option value="">Select genre</option>
              <option value="live-band">Live Band</option>
              <option value="dj">DJ</option>
              <option value="singer">Solo Singer</option>
              <option value="dance">Dance Troupe</option>
              <option value="comedy">Comedy</option>
              <option value="magic">Magic/Illusion</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="performerExperience">
              Years of Experience <span>*</span>
            </label>
            <select
              id="performerExperience"
              value={formData.performerExperience}
              onChange={(e) => handleInputChange('performerExperience', e.target.value)}
              required
            >
              <option value="">Select experience level</option>
              <option value="beginner">Beginner (0-2 years)</option>
              <option value="intermediate">Intermediate (2-5 years)</option>
              <option value="advanced">Advanced (5-10 years)</option>
              <option value="professional">Professional (10+ years)</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="performerRequirements">Special Requirements</label>
            <textarea
              id="performerRequirements"
              placeholder="E.g., stage setup, lighting, sound requirements, audience size preference"
              rows={4}
              style={{ resize: 'vertical' }}
              onChange={(e) => handleInputChange('performerRequirements', e.target.value)}
            />
          </div>
        </>
      )}

      {formData.hiringFor === 'crew' && (
        <>
          <div className="form-group">
            <label htmlFor="crewRole">
              Role/Position <span>*</span>
            </label>
            <select
              id="crewRole"
              value={formData.crewRole}
              onChange={(e) => handleInputChange('crewRole', e.target.value)}
              required
            >
              <option value="">Select role</option>
              <option value="setup-teardown">Setup & Teardown Crew</option>
              <option value="ushers">Ushers/Front of House</option>
              <option value="security">Security</option>
              <option value="parking">Parking Attendants</option>
              <option value="catering">Catering Staff</option>
              <option value="technical">Technical Support</option>
              <option value="logistics">Logistics/Coordination</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="crewExperience">
              Years of Experience <span>*</span>
            </label>
            <select
              id="crewExperience"
              value={formData.crewExperience}
              onChange={(e) => handleInputChange('crewExperience', e.target.value)}
              required
            >
              <option value="">Select experience level</option>
              <option value="entry">Entry Level</option>
              <option value="intermediate">Intermediate</option>
              <option value="experienced">Experienced</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="crewTeamSize">Team Size Needed</label>
            <input
              type="number"
              id="crewTeamSize"
              min="1"
              placeholder="Number of crew members needed"
              onChange={(e) => handleInputChange('crewTeamSize', e.target.value)}
            />
          </div>
        </>
      )}
    </div>
  )
}
