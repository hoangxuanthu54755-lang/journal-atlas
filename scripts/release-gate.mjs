import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const source = path.join(root, 'src', 'data', 'pdf-journals.json')
const records = JSON.parse(fs.readFileSync(source, 'utf8'))

const unresolved = records.filter((record) => !record.verified || !record.officialUrl || !record.feeStatus || !record.reviewCycle)
if (unresolved.length > 0) {
  console.error(`release gate blocked: ${unresolved.length}/${records.length} records still need field-level verification`)
  console.error('The custom domain must remain on the existing site until this gate passes.')
  process.exit(1)
}

console.log(`release gate passed for ${records.length} records`)
