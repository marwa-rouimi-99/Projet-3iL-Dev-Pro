import { Router } from 'express'
import { subjects } from '../data/teachers.js'
export const subjectRoutes = Router()
subjectRoutes.get('/', (req, res) => res.json(subjects))
