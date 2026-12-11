import { Router } from 'express'
import { TeacherService } from '../services/TeacherService.js'
export const teacherRoutes = Router()
const service = new TeacherService()
const valid = data => data && typeof data === 'object' && !Array.isArray(data)
const nameOK = value => typeof value === 'string' && value.trim().length > 0
teacherRoutes.get('/', (req, res) => res.json(service.search(req.query)))
teacherRoutes.get('/:id', (req, res) => {
  const teacher = service.findById(Number(req.params.id))
  if (!teacher) return res.status(404).json({ message: 'Enseignant introuvable' })
  res.json(teacher)
})
teacherRoutes.post('/', (req, res) => {
  const data = req.body
  if (!valid(data) || !nameOK(data.nom) || !nameOK(data.prenom))
    return res.status(400).json({ message: 'Nom et prénom obligatoires' })
  res.status(201).json(service.addTeacher(data))
})
teacherRoutes.put('/:id', (req, res) => {
  const data = req.body
  if (!valid(data) || ('nom' in data && !nameOK(data.nom)) || ('prenom' in data && !nameOK(data.prenom)))
    return res.status(400).json({ message: 'Données invalides' })
  const teacher = service.update(Number(req.params.id), data)
  if (!teacher) return res.status(404).json({ message: 'Enseignant introuvable' })
  res.json(teacher)
})
teacherRoutes.delete('/:id', (req, res) => {
  if (!service.delete(Number(req.params.id))) return res.status(404).json({ message: 'Enseignant introuvable' })
  res.status(204).end()
})
