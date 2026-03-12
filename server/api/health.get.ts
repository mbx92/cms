import { prisma } from '../utils/prisma'

export default defineEventHandler(async () => {
  try {
    await prisma.$queryRaw`SELECT 1`

    return {
      ok: true,
      database: 'connected',
      timestamp: new Date().toISOString()
    }
  } catch (error) {
    return {
      ok: false,
      database: 'disconnected',
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }
  }
})
