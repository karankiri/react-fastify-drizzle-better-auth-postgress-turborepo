import { migrate } from 'drizzle-orm/postgres-js/migrator'
import { db, connection } from './client.js'

async function runMigrations() {
  console.log('Running migrations...')
  
  try {
    await migrate(db, { migrationsFolder: './drizzle' })
    console.log('Migrations completed successfully!')
  } catch (error) {
    console.error('Migration failed:', error)
    process.exit(1)
  } finally {
    await connection.end()
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runMigrations()
}