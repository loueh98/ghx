import path from "node:path"
import { createDb, MEMORY } from "./create"

const serverRoot = path.resolve(import.meta.dir, "../..")

const file = process.env.DB_FILE_NAME
if (!file) throw new Error("DB_FILE_NAME is not set")

export const db = createDb(
  file === MEMORY ? file : path.resolve(serverRoot, file)
)
