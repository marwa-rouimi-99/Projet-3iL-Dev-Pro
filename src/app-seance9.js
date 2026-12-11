import { TeacherService } from './services/TeacherService.js'
const service = new TeacherService()
console.log('TMP Backend démarré')
console.table(service.findAll())
console.log(service.findById(1), service.count())
service.displayStatistics()
