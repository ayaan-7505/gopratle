'use client'

import { useState } from 'react'
import Step1EventBasics from './steps/Step1EventBasics'
import Step2CategorySpecific from './steps/Step2CategorySpecific'
import Step3CategorySpecific from './steps/Step3CategorySpecific'
import Step4Submission from './steps/Step4Submission'

export default function EventForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    eventName: '',
    eventType: 'conference',
    dateType: 'single', // 'single' or 'range'
    eventDate: '',
    startDate: '',
    endDate: '',
    location: '',
    venue: '',
    hiringFor: '', // 'eventPlanner', 'performer', 'crew'
    // Category specific fields
    planerPosition: '',
    plannerExperience: '',
    plannerBudget: '',
    performerGenre: '',
    performerExperience: '',
    performerEquipment: '',
    crewRole: '',
    crewExperience: '',
    crewAvailability: [],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleInputChange = (
    field: string,
    value: any
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(
          formData.eventName &&
          formData.eventType &&
          (formData.dateType === 'single' ? formData.eventDate : formData.startDate && formData.endDate) &&
          formData.location &&
          formData.hiringFor
        )
      case 2:
        if (formData.hiringFor === 'eventPlanner') {
          return !!(formData.planerPosition && formData.plannerExperience)
        } else if (formData.hiringFor === 'performer') {
          return !!(formData.performerGenre && formData.performerExperience)
        } else if (formData.hiringFor === 'crew') {
          return !!(formData.crewRole && formData.crewExperience)
        }
        return false
      case 3:
        if (formData.hiringFor === 'eventPlanner') {
          return !!formData.plannerBudget
        } else if (formData.hiringFor === 'performer') {
          return !!formData.performerEquipment
        } else if (formData.hiringFor === 'crew') {
          return formData.crewAvailability.length > 0
        }
        return false
      default:
        return true
    }
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1)
    } else {
      setErrorMessage('Please fill in all required fields')
      setTimeout(() => setErrorMessage(''), 3000)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
      const response = await fetch(`${apiUrl}/api/requirements`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          eventName: formData.eventName,
          eventType: formData.eventType,
          dateRange: {
            type: formData.dateType,
            date: formData.eventDate,
            startDate: formData.startDate,
            endDate: formData.endDate,
          },
          location: formData.location,
          venue: formData.venue,
          hiringFor: formData.hiringFor,
          ...(formData.hiringFor === 'eventPlanner' && {
            eventPlanner: {
              position: formData.planerPosition,
              experience: formData.plannerExperience,
              budget: formData.plannerBudget,
            },
          }),
          ...(formData.hiringFor === 'performer' && {
            performer: {
              genre: formData.performerGenre,
              experience: formData.performerExperience,
              equipment: formData.performerEquipment,
            },
          }),
          ...(formData.hiringFor === 'crew' && {
            crew: {
              role: formData.crewRole,
              experience: formData.crewExperience,
              availability: formData.crewAvailability,
            },
          }),
        }),
      })

      if (response.ok) {
        setSubmissionStatus('success')
        setCurrentStep(5)
      } else {
        setSubmissionStatus('error')
        const error = await response.json()
        setErrorMessage(error.message || 'Failed to submit requirements')
      }
    } catch (error) {
      setSubmissionStatus('error')
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="form-container">
      {/* Step Indicator */}
      <div className="step-indicator">
        {[1, 2, 3, 4].map((step, index) => (
          <div key={step}>
            <div
              className="step"
              onClick={() => {
                if (step < currentStep) {
                  setCurrentStep(step)
                }
              }}
            >
              <div
                className={`step-circle ${
                  step === currentStep ? 'active' : ''
                } ${step < currentStep ? 'completed' : ''}`}
              >
                {step < currentStep ? '✓' : step}
              </div>
              <div
                className={`step-label ${step === currentStep ? 'active' : ''}`}
              >
                Step {step}
              </div>
            </div>
            {index < 3 && (
              <div className={`step-separator ${step < currentStep ? 'active' : ''}`} />
            )}
          </div>
        ))}
      </div>

      {/* Error Message */}
      {errorMessage && (
        <div className="error-message" style={{ marginBottom: '1rem' }}>
          {errorMessage}
        </div>
      )}

      {/* Success Message */}
      {submissionStatus === 'success' && (
        <div className="success-message">
          Successfully posted requirement!
        </div>
      )}

      {/* Form Steps */}
      {currentStep === 1 && (
        <Step1EventBasics formData={formData} handleInputChange={handleInputChange} />
      )}

      {currentStep === 2 && (
        <Step2CategorySpecific formData={formData} handleInputChange={handleInputChange} />
      )}

      {currentStep === 3 && (
        <Step3CategorySpecific formData={formData} handleInputChange={handleInputChange} />
      )}

      {currentStep === 4 && (
        <Step4Submission formData={formData} />
      )}

      {submissionStatus !== 'success' && (
        <div className="button-group">
          <div className="btn-group-left">
            {currentStep > 1 && (
              <button className="btn btn-secondary" onClick={handlePrevious}>
                ← Previous
              </button>
            )}
          </div>
          <div className="btn-group-right">
            {currentStep < 4 && (
              <button className="btn btn-primary" onClick={handleNext}>
                Next →
              </button>
            )}
            {currentStep === 4 && (
              <button
                className="btn btn-primary"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span> Submitting...
                  </>
                ) : (
                  'Submit'
                )}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
