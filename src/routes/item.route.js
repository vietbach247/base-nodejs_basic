import express from 'express'
import * as itemController from '@/controllers/item.controller.js'

const router = express.Router()

router.get('/', itemController.list)
router.get('/:id', itemController.getOne)
router.post('/', itemController.create)
router.patch('/:id', itemController.update)
router.delete('/:id', itemController.remove)

export default router
