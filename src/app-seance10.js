import express from 'express'
import { TeacherService } from './services/TeacherService.js'
import { subjects, messages } from './data/teachers.js'
const app = express()
const service = new TeacherService()
app.get('/', (req, res) => res.send('Bienvenue sur TMP API'))
app.get('/teachers', (req, res) => res.json(service.search(req.query)))
app.get('/teachers/:id', (req, res) => {
  const teacher = service.findById(Number(req.params.id))
  if (!teacher) return res.status(404).json({ message: 'Introuvable' })
  res.json(teacher)
})
app.get('/subjects', (req, res) => res.json(subjects))
app.get('/messages', (req, res) => res.json(messages))
app.get('/status', (req, res) => res.json({ status: 'OK' }))
app.get('/about', (req, res) => res.json({ name: 'TMP' }))
app.get('/api', (req, res) => res.json(['/', '/teachers', '/teachers/:id', '/subjects', '/messages', '/status', '/about']))
app.listen(3000, () => console.log('Serveur démarré sur le port 3000'))
