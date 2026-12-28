// Carregador leve do catálogo de seed em JSON (evita compilar 1,5 MB de TypeScript).
import fs from 'fs'
import path from 'path'
import type { CategoryId, StoreId } from '../shared/types'

export interface SeedDef {
  name: string
  store: StoreId
  url: string
  targetPrice: number
  category: CategoryId
  price?: number
  imageUrl?: string | null
  checkedAt?: string
}

function loadSeedDefs(): SeedDef[] {
  const candidates = [
    path.join(__dirname, 'seedData.json'),
    path.resolve(__dirname, '..', '..', 'server', 'seedData.json')
  ]
  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8')) as SeedDef[]
    }
  }
  return []
}

export const SEED_DEFS: SeedDef[] = loadSeedDefs()
