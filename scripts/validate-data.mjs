import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const file = path.join(root, 'src', 'data', 'pdf-journals.json')
const records = JSON.parse(fs.readFileSync(file, 'utf8'))
const names = new Set(records.map((record) => `${record.language}:${record.name.toLowerCase()}`))
const chinese = records.filter((record) => record.language === '中文').length
const english = records.filter((record) => record.language === '英文').length

if (records.length !== 193 || chinese !== 19 || english !== 174) {
  throw new Error(`PDF directory gate failed. expected 193/19/174, got ${records.length}/${chinese}/${english}`)
}
if (names.size !== records.length || records.some((record) => !record.name || !record.directoryTier)) {
  throw new Error('PDF directory gate failed. duplicate or incomplete records found')
}

console.log(`data gate passed: ${records.length} PDF records (${chinese} Chinese, ${english} English)`)
