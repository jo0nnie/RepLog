import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

let exercises = []

app.get('/api/exercises', (req, res) => {
  res.json(exercises)
})

app.listen(3001, () => {
  console.log('API en http://localhost:3001')
})