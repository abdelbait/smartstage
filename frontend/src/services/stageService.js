// Service de données : appels HTTP vers l'API NestJS (étape 10).
// Les noms getStages et getStageById sont conservés comme dans la version simulée.
const API_URL = `${import.meta.env.VITE_API_URL ?? 'http://localhost:3000'}/stages`

async function request(url, options) {
  let res
  try {
    res = await fetch(url, options)
  } catch {
    throw new Error('Serveur indisponible. Vérifiez que le backend est lancé.')
  }
  if (res.status === 404) throw new Error('Offre introuvable.')
  if (!res.ok) {
    let detail = `Erreur serveur (${res.status}).`
    try {
      const body = await res.json()
      if (Array.isArray(body?.message)) detail = body.message.join(', ')
      else if (typeof body?.message === 'string') detail = body.message
    } catch {
      // keep fallback message
    }
    throw new Error(detail)
  }
  return res.json()
}

export const getStages = () => request(API_URL)

export const getStageById = (id) => request(`${API_URL}/${id}`)

export const createStage = (stage) =>
  request(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(stage),
  })

export const updateStage = (id, stage) =>
  request(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(stage),
  })

export const deleteStage = (id) => request(`${API_URL}/${id}`, { method: 'DELETE' })
