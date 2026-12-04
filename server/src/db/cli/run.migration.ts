import { applyMigration } from "../migration"
import { db } from "../sqlite"

applyMigration(db)

db.$client.close()

console.log("Migrations applied.")
