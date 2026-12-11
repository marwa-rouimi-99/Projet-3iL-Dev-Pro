import fs from 'node:fs'
const lower = value => String(value ?? '').toLowerCase()

export class TeacherManager {
  constructor() { this.teachers = [] }

  // CRUD
  create(t) {
    if (!t || t.id == null || this.exists(t.id)) return false
    this.teachers.push(t)
    return t
  }
  findAll() { return [...this.teachers] }
  findById(id) { return this.teachers.find(t => t.id === id) ?? null }
  update(id, data) {
    const t = this.findById(id)
    if (!t) return null
    const { id: ignoredId, ...changes } = data
    Object.assign(t, changes)
    return t
  }
  delete(id) {
    const i = this.teachers.findIndex(t => t.id === id)
    if (i === -1) return false
    this.teachers.splice(i, 1)
    return true
  }
  count() { return this.teachers.length }
  exists(id) { return this.teachers.some(t => t.id === id) }
  clear() { this.teachers = [] }
  reset() { this.clear() }

  // Recherche, tri et statistiques
  findByEmail(email) {
    return this.teachers.find(t => lower(t.email) === lower(email)) ?? null
  }
  findByOffice(bureau) { return this.teachers.filter(t => t.bureau === bureau) }
  findByName(nom) { return this.teachers.filter(t => lower(t.nom).includes(lower(nom))) }
  findByFirstName(prenom) { return this.teachers.filter(t => lower(t.prenom).includes(lower(prenom))) }
  findByKeyword(word) {
    return this.teachers.filter(({ nom, prenom, email }) =>
      [nom, prenom, email].some(v => lower(v).includes(lower(word))))
  }
  getAllNames() { return this.teachers.map(t => t.nom) }
  getTeacherNames() { return this.teachers.map(({ nom, prenom }) => `${nom} ${prenom}`) }
  sortByName() { return [...this.teachers].sort((a, b) => a.nom.localeCompare(b.nom)) }
  getUniqueOffices() { return [...new Set(this.teachers.map(t => t.bureau))] }
  sortOffices() { return this.getUniqueOffices().sort() }
  getOfficeStatistics() {
    return this.teachers.reduce((stats, t) => {
      stats[t.bureau] = (stats[t.bureau] ?? 0) + 1
      return stats
    }, {})
  }
  displayStatistics() {
    console.log("Nombre total :", this.count())
    console.log("Bureaux :", this.getUniqueOffices())
    console.log("Enseignants :", this.getTeacherNames())
    console.table(this.findAll())
    console.table(this.getOfficeStatistics())
  }

  // Séance 4
  getTeacherSummary(id) {
    const t = this.findById(id)
    if (!t) return null
    const { nom, prenom, bureau } = t
    return { nom, prenom, bureau }
  }
  createTeacherCopy(id) {
    const t = this.findById(id)
    return t ? { ...t } : null
  }
  cloneTeacher(id) { return this.createTeacherCopy(id) }
  mergeTeacherData(id, data) {
    const t = this.findById(id)
    return t ? { ...t, ...data, id: t.id } : null
  }
  updateTeacher(id, data) {
    const t = this.mergeTeacherData(id, data)
    if (!t) return null
    return this.update(id, t)
  }
  sanitizeTeacher(id) {
    const t = this.findById(id)
    if (!t) return null
    const { nom, prenom, email, bureau } = t
    return { nom, prenom, email, bureau }
  }
  duplicateTeacher(id) {
    const t = this.findById(id)
    if (!t) return null
    const newId = Math.max(0, ...this.teachers.map(t => t.id)) + 1
    return this.create({ ...t, id: newId })
  }
  teacherPreview(id) {
    const t = this.findById(id)
    if (!t) return null
    const { nom, prenom, email, bureau } = t
    return { nomComplet: `${prenom} ${nom}`, email: email ?? 'Inconnu', bureau: bureau ?? 'Inconnu' }
  }

  // Bonus
  search(criteria = {}) {
    return this.teachers.filter(t =>
      (!criteria.nom || lower(t.nom).includes(lower(criteria.nom))) &&
      (!criteria.bureau || t.bureau === criteria.bureau) &&
      (!criteria.email || lower(t.email).includes(lower(criteria.email))))
  }
  exportData() { return JSON.stringify(this.teachers, null, 2) }
  importDataFromFile(filePath) { return this.importData(fs.readFileSync(filePath, "utf8")) }
  importData(json) {
    const data = JSON.parse(json)
    if (!Array.isArray(data)) throw new Error('Tableau attendu')
    this.teachers = data
    return this.count()
  }
}
