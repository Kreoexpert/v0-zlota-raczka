import { neon } from '@neondatabase/serverless'

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set')
}

export const sql = neon(process.env.DATABASE_URL)

// Helper function for single result queries
export async function queryOne<T>(query: ReturnType<typeof sql>): Promise<T | null> {
  const results = await query
  return (results[0] as T) || null
}

// Helper function for multiple results
export async function queryMany<T>(query: ReturnType<typeof sql>): Promise<T[]> {
  const results = await query
  return results as T[]
}
