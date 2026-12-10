import express from 'express'
import 'dotenv/config'
import { tareaRouter } from './routes/taskRoutes.js'
import { connectDB } from './config/db.js'
import cors from 'cors'
const app = express()
const PORT = process.env.PORT || 1234
app.disable('x-powered-by')
app.use(cors({ origin: 'http://localhost:4200' }))
app.use(express.json())
app.use('/api/actividades', tareaRouter)

app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' })
})

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error)

  const status = error.status === 400 ? 400 : 500
  const message = status === 400 ? 'El JSON enviado no es válido' : 'Error interno del servidor'
  if (status === 500) console.error('Error en la solicitud:', error)

  return res.status(status).json({ error: message })
})

async function startServer () {
  try {
    await connectDB()
    app.listen(PORT, () => {
      console.log(`El servidor esta escuchando en el puerto http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Error al iniciar el servidor', error)
    process.exit(1)
  }
}
startServer()
