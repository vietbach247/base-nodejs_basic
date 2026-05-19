import express from 'express'
import { home } from '@/controllers/home.controller.js'
import itemRoutes from '@/routes/item.route.js'

const router = express.Router()

router.get('/', home)
router.use('/items', itemRoutes)

export default router
