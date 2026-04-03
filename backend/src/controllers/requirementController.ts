import { Request, Response } from 'express'
import { Requirement, IRequirement } from '../models/Requirement'

// Create a new requirement
export const createRequirement = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const {
      eventName,
      eventType,
      dateRange,
      location,
      venue,
      hiringFor,
      eventPlanner,
      performer,
      crew,
    } = req.body

    // Validate required fields
    if (!eventName || !eventType || !dateRange || !location || !hiringFor) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields',
      })
    }

    // Create new requirement
    const requirement: IRequirement = new Requirement({
      eventName,
      eventType,
      dateRange,
      location,
      venue,
      hiringFor,
      eventPlanner: hiringFor === 'eventPlanner' ? eventPlanner : undefined,
      performer: hiringFor === 'performer' ? performer : undefined,
      crew: hiringFor === 'crew' ? crew : undefined,
    })

    await requirement.save()

    console.log(`✓ Requirement created: ${requirement._id}`)

    return res.status(201).json({
      success: true,
      message: 'Requirement posted successfully',
      data: requirement,
    })
  } catch (error) {
    console.error('Error creating requirement:', error)
    return res.status(500).json({
      success: false,
      message: 'Failed to create requirement',
      error: error instanceof Error ? error.message : 'Unknown error',
    })
  }
}

// Get all requirements
export const getAllRequirements = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { hiringFor, status } = req.query

    // Build filter object
    const filter: any = {}
    if (hiringFor) filter.hiringFor = hiringFor
    if (status) filter.status = status

    const requirements = await Requirement.find(filter).sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      count: requirements.length,
      data: requirements,
    })
  } catch (error) {
    console.error('Error fetching requirements:', error)
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch requirements',
      error: error instanceof Error ? error.message : 'Unknown error',
    })
  }
}

// Get requirement by ID
export const getRequirementById = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { id } = req.params

    const requirement = await Requirement.findById(id)

    if (!requirement) {
      return res.status(404).json({
        success: false,
        message: 'Requirement not found',
      })
    }

    return res.status(200).json({
      success: true,
      data: requirement,
    })
  } catch (error) {
    console.error('Error fetching requirement:', error)
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch requirement',
      error: error instanceof Error ? error.message : 'Unknown error',
    })
  }
}

// Get requirements by category
export const getRequirementsByCategory = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { category } = req.params

    // Validate category
    if (!['eventPlanner', 'performer', 'crew'].includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category. Must be eventPlanner, performer, or crew',
      })
    }

    const requirements = await Requirement.find({
      hiringFor: category,
      status: 'active',
    }).sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      category,
      count: requirements.length,
      data: requirements,
    })
  } catch (error) {
    console.error('Error fetching requirements by category:', error)
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch requirements',
      error: error instanceof Error ? error.message : 'Unknown error',
    })
  }
}

// Update requirement
export const updateRequirement = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { id } = req.params
    const updateData = req.body

    const requirement = await Requirement.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    })

    if (!requirement) {
      return res.status(404).json({
        success: false,
        message: 'Requirement not found',
      })
    }

    console.log(`✓ Requirement updated: ${id}`)

    return res.status(200).json({
      success: true,
      message: 'Requirement updated successfully',
      data: requirement,
    })
  } catch (error) {
    console.error('Error updating requirement:', error)
    return res.status(500).json({
      success: false,
      message: 'Failed to update requirement',
      error: error instanceof Error ? error.message : 'Unknown error',
    })
  }
}

// Update requirement status
export const updateRequirementStatus = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { id } = req.params
    const { status } = req.body

    if (!['active', 'filled', 'closed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be active, filled, or closed',
      })
    }

    const requirement = await Requirement.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    )

    if (!requirement) {
      return res.status(404).json({
        success: false,
        message: 'Requirement not found',
      })
    }

    console.log(`✓ Requirement status updated: ${id} -> ${status}`)

    return res.status(200).json({
      success: true,
      message: 'Requirement status updated successfully',
      data: requirement,
    })
  } catch (error) {
    console.error('Error updating requirement status:', error)
    return res.status(500).json({
      success: false,
      message: 'Failed to update requirement status',
      error: error instanceof Error ? error.message : 'Unknown error',
    })
  }
}

// Delete requirement
export const deleteRequirement = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { id } = req.params

    const requirement = await Requirement.findByIdAndDelete(id)

    if (!requirement) {
      return res.status(404).json({
        success: false,
        message: 'Requirement not found',
      })
    }

    console.log(`✓ Requirement deleted: ${id}`)

    return res.status(200).json({
      success: true,
      message: 'Requirement deleted successfully',
      data: requirement,
    })
  } catch (error) {
    console.error('Error deleting requirement:', error)
    return res.status(500).json({
      success: false,
      message: 'Failed to delete requirement',
      error: error instanceof Error ? error.message : 'Unknown error',
    })
  }
}

// Get statistics
export const getStatistics = async (
  _req: Request,
  res: Response
): Promise<Response> => {
  try {
    const totalRequirements = await Requirement.countDocuments()
    const activeRequirements = await Requirement.countDocuments({
      status: 'active',
    })
    const filledRequirements = await Requirement.countDocuments({
      status: 'filled',
    })

    const byCategory = await Requirement.aggregate([
      {
        $group: {
          _id: '$hiringFor',
          count: { $sum: 1 },
          active: {
            $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] },
          },
        },
      },
    ])

    const byEventType = await Requirement.aggregate([
      {
        $group: {
          _id: '$eventType',
          count: { $sum: 1 },
        },
      },
    ])

    return res.status(200).json({
      success: true,
      statistics: {
        total: totalRequirements,
        active: activeRequirements,
        filled: filledRequirements,
        closed: totalRequirements - activeRequirements - filledRequirements,
        byCategory: byCategory.reduce(
          (acc, item) => {
            acc[item._id] = { total: item.count, active: item.active }
            return acc
          },
          {} as Record<string, { total: number; active: number }>
        ),
        byEventType: byEventType.reduce(
          (acc, item) => {
            acc[item._id] = item.count
            return acc
          },
          {} as Record<string, number>
        ),
      },
    })
  } catch (error) {
    console.error('Error fetching statistics:', error)
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics',
      error: error instanceof Error ? error.message : 'Unknown error',
    })
  }
}
