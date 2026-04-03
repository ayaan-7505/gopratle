import { Router } from 'express'
import {
  createRequirement,
  getAllRequirements,
  getRequirementById,
  getRequirementsByCategory,
  updateRequirement,
  updateRequirementStatus,
  deleteRequirement,
  getStatistics,
} from '../controllers/requirementController'

const router = Router()

// Create requirement (handled in POST /api/requirements)
router.post('/', createRequirement)

// Get all requirements
router.get('/', getAllRequirements)

// Get statistics
router.get('/stats', getStatistics)

// Get requirements by category
router.get('/category/:category', getRequirementsByCategory)

// Get requirement by ID
router.get('/:id', getRequirementById)

// Update requirement
router.put('/:id', updateRequirement)

// Update requirement status
router.patch('/:id/status', updateRequirementStatus)

// Delete requirement
router.delete('/:id', deleteRequirement)

export default router
