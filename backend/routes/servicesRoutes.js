import express from 'express'
import { 
  getAllServices, 
  createService, 
  updateService, 
  deleteService,
  toggleServiceActive
} from '../controllers/servicesController.js'

const router = express.Router()

router.get('/', getAllServices)
router.post('/', createService)
router.put('/:id', updateService)
router.delete('/:id', deleteService)
router.patch('/:id/toggle', toggleServiceActive)

export default router
