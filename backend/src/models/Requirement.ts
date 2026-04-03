import mongoose, { Schema, Document } from 'mongoose'

interface IEventPlannerRequirement {
  position: string
  experience: string
  budget: string
  skills?: string
  notes?: string
}

interface IPerformerRequirement {
  genre: string
  experience: string
  equipment: string[]
  requirements?: string
  fee?: string
}

interface ICrewRequirement {
  role: string
  experience: string
  teamSize?: number
  shifts?: string
  hourly?: string
  availability: string[]
}

interface IRequirement extends Document {
  eventName: string
  eventType: string
  dateRange: {
    type: 'single' | 'range'
    date?: string
    startDate?: string
    endDate?: string
  }
  location: string
  venue?: string
  hiringFor: 'eventPlanner' | 'performer' | 'crew'
  eventPlanner?: IEventPlannerRequirement
  performer?: IPerformerRequirement
  crew?: ICrewRequirement
  createdAt: Date
  updatedAt: Date
  status: 'active' | 'filled' | 'closed'
}

const RequirementSchema = new Schema<IRequirement>(
  {
    eventName: { type: String, required: true },
    eventType: { type: String, required: true },
    dateRange: {
      type: {
        type: String,
        enum: ['single', 'range'],
        required: true,
      },
      date: { type: String },
      startDate: { type: String },
      endDate: { type: String },
    },
    location: { type: String, required: true },
    venue: { type: String },
    hiringFor: {
      type: String,
      enum: ['eventPlanner', 'performer', 'crew'],
      required: true,
    },
    eventPlanner: {
      position: String,
      experience: String,
      budget: String,
      skills: String,
      notes: String,
    },
    performer: {
      genre: String,
      experience: String,
      equipment: [String],
      requirements: String,
      fee: String,
    },
    crew: {
      role: String,
      experience: String,
      teamSize: Number,
      shifts: String,
      hourly: String,
      availability: [String],
    },
    status: {
      type: String,
      enum: ['active', 'filled', 'closed'],
      default: 'active',
    },
  },
  {
    timestamps: true,
  }
)

export const Requirement = mongoose.model<IRequirement>(
  'Requirement',
  RequirementSchema
)

export type {
  IRequirement,
  IEventPlannerRequirement,
  IPerformerRequirement,
  ICrewRequirement,
}
