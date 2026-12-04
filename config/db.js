import 'dotenv/config'
import { MongoClient } from 'mongodb'

const uri = process.env.MONGO_URI
if (!uri) {
  throw new Error('Falta configurar MONGO_URI en el archivo .env')
}
const client = new MongoClient(uri)
let db = null

export async function connectDB () {
  if (db) {
    return db
  }
  try {
    await client.connect()
    db = client.db('proyectoParcial')
    console.log('Conectado a Mongo')
    return db
  } catch (error) {
    console.error('No se pudo conectar a MongoDB:', error.message)
    throw error
  }
}

export async function disconnectDB () {
  if (!db) {
    return
  }
  await client.close()
  db = null
  console.log('Desconectado')
}
