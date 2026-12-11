import { Router } from 'express'
import { messages } from '../data/teachers.js'
export const messageRoutes = Router()
messageRoutes.get('/', (req, res) => res.json(messages))
