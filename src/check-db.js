import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
try { console.log(await prisma.teacher.findMany()) }
catch (error) { console.error(error.message); process.exitCode = 1 }
finally { await prisma.$disconnect() }
