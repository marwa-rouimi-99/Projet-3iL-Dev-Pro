import { TeacherManager } from './TeacherManager.js'
import { teachers } from '../data/teachers.js'
export class TeacherService extends TeacherManager {
  constructor() {
    super()
    teachers.forEach(t => this.create({ ...t }))
  }
  addTeacher(data) {
    const id = Math.max(0, ...this.teachers.map(t => t.id)) + 1
    return this.create({ ...data, id })
  }
}
