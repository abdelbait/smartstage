// Version simulée (étape 3) : retourne les données locales avec un délai.
import { stages } from '../data/stages'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getStages() {
  await delay(500)
  return stages
}

export async function getStageById(id) {
  await delay(500)
  const stage = stages.find((s) => s.id === Number(id))
  if (!stage) throw new Error('Offre introuvable.')
  return stage
}
