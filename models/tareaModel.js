import { ObjectId } from 'mongodb'
import { connectDB } from '../config/db.js'

const COLLECTION_NAME = 'tareas'

export class TareasModel {
  static async getCollection () {
    const db = await connectDB()
    return db.collection(COLLECTION_NAME)
  }

  static async getAll () {
    const collection = await this.getCollection()
    return await collection.find({}).toArray()
  }

  static async getId ({ id }) {
    const collection = await this.getCollection()
    const objectId = new ObjectId(id)
    return await collection.findOne({ _id: objectId })
  }

  static async create ({ input }) {
    const collection = await this.getCollection()
    const { insertedId } = await collection.insertOne(input)
    return {
      _id: insertedId,
      ...input
    }
  }

  static async update ({ id, input }) {
    const collection = await this.getCollection()
    const objectId = new ObjectId(id)
    const updatedTask = await collection.findOneAndUpdate(
      { _id: objectId },
      { $set: input },
      { returnDocument: 'after' }
    )
    return updatedTask
  }

  static async delete ({ id }) {
    const collection = await this.getCollection()
    const objectId = new ObjectId(id)
    const { deletedCount } = await collection.deleteOne({ _id: objectId })
    return deletedCount > 0
  }
}
