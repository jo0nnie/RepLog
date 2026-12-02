import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())
app.use((req, res, next) => {
  console.log(req.method, req.url)
  next()
})

let exercises = []

function validar({ nombre, series, repeticiones, peso }) {
  if (!nombre) return 'Falta el nombre'
  if (!Number.isFinite(series) || series < 1 || series > 4) return 'Series entre 1 y 4'
  if (!Number.isFinite(repeticiones) || repeticiones < 1 || repeticiones > 15) return 'Repeticiones entre 1 y 15'
  if (!Number.isFinite(peso) || peso < 1 || peso > 300) return 'Peso entre 1 y 300 kg'
  return null
}

app.get('/api/exercises', (req, res) => {
  res.json(exercises)
})

app.post('/api/exercises', (req, res) => {
  const error = validar(req.body)
  if (error) return res.status(400).json({ error })

  const { nombre, series, repeticiones, peso } = req.body
  const nuevo = { id: Date.now(), nombre, series, repeticiones, peso }
  exercises.push(nuevo)
  res.status(201).json(nuevo)
})

app.put('/api/exercises/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = exercises.findIndex(e => e.id === id)
  if (index === -1) return res.status(404).json({ error: 'No existe ese ejercicio' })

  const error = validar(req.body)
  if (error) return res.status(400).json({ error })

  const { nombre, series, repeticiones, peso } = req.body
  exercises[index] = { id, nombre, series, repeticiones, peso }
  res.json(exercises[index])
})

app.delete('/api/exercises/:id', (req, res) => {
  const id = Number(req.params.id)
  exercises = exercises.filter(e => e.id !== id)
  res.status(204).end()
})

app.listen(3001, () => {
  console.log('API en http://localhost:3001')
})