import express from 'express'
import { PORT } from './config.js'
import { teacherRoutes } from './routes/teacherRoutes.js'
import { subjectRoutes } from './routes/subjectRoutes.js'
import { messageRoutes } from './routes/messageRoutes.js'
export const app = express()
app.use(express.json())
app.get('/', (req, res) => res.json({ message: 'Bienvenue sur TMP API' }))
app.use('/teachers', teacherRoutes)
app.use('/subjects', subjectRoutes)
app.use('/messages', messageRoutes)
app.get('/status', (req, res) => res.json({ status: 'UP' }))
app.get('/about', (req, res) => res.json({ name: 'TMP API', version: '1' }))
app.get('/api', (req, res) => res.json(['GET /teachers', 'GET /teachers/:id', 'POST /teachers', 'PUT /teachers/:id', 'DELETE /teachers/:id', '/subjects', '/messages', '/status', '/about']))
app.use((req, res) => res.status(404).json({ message: 'Route introuvable' }))
app.use((error, req, res, next) => {
  const status = error.status === 400 ? 400 : 500
  res.status(status).json({ message: status === 400 ? 'JSON invalide' : 'Erreur serveur' })
})
app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`))
