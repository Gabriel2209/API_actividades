import { TareasModel } from '../models/tareaModel.js'
import { taskValidator, taskValidatorPartial } from '../config/schema.js'
import { ObjectId } from 'mongodb'

export class TareaController {
  static async getAll (req, res) {
    const tareas = await TareasModel.getAll()
    return res.status(200).json(tareas)
  }

  static async getId (req, res) {
    const { id } = req.params
    if (!ObjectId.isValid(id)) return res.status(400).json({ message: 'El ID no es valido' })
    const tarea = await TareasModel.getId({ id })
    if (!tarea) return res.status(404).json({ message: 'Tarea no encontrada' })
    return res.status(200).json(tarea)
  }

  static async create (req, res) {
    const result = taskValidator(req.body)
    if (result.error) return res.status(400).json({ message: JSON.parse(result.error.message) })
    const newTask = await TareasModel.create({ input: result.data })
    return res.status(201).json(newTask)
  }

  static async update (req, res) {
    const result = taskValidatorPartial(req.body)
    if (result.error) return res.status(400).json({ message: JSON.parse(result.error.message) })
    const { id } = req.params
    if (!ObjectId.isValid(id)) return res.status(400).json({ message: 'El ID no es valido' })
    const updatedTask = await TareasModel.update({ id, input: result.data })
    if (updatedTask === null) return res.status(404).json({ message: 'Tarea no encontrada' })
    return res.status(200).json(updatedTask)
  }

  static async delete (req, res) {
    const { id } = req.params
    if (!ObjectId.isValid(id)) return res.status(400).json({ message: 'El ID no es valido' })
    const result = await TareasModel.delete({ id })
    if (result === false) return res.status(404).json({ message: 'Tarea no encontrada' })
    return res.status(200).json({ message: 'Tarea eliminada' })
  }
}
