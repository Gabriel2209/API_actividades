import { Router } from 'express'
import { TareaController } from '../controllers/tareaController.js'

export const tareaRouter = Router()

tareaRouter.get('/', TareaController.getAll)
tareaRouter.post('/', TareaController.create)
tareaRouter.get('/:id', TareaController.getId)
tareaRouter.patch('/:id', TareaController.update)
tareaRouter.delete('/:id', TareaController.delete)
