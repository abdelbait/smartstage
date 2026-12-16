import { useEffect, useState } from 'react'
import Header from './components/Header'
import StageCard from './components/StageCard'
import StageForm from './components/StageForm'
import {
  getStages, getStageById, createStage, updateStage, deleteStage,
} from './services/stageService'

export default function App() {
  const [stages, setStages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [ville, setVille] = useState('')
  const [selected, setSelected] = useState(null)
  const [showForm, setShowForm] = useState(false) // formulaire ouvert ?
  const [editing, setEditing] = useState(null) // offre en cours de modification

  // Charger (ou recharger) la liste
  const loadStages = async () => {
    setLoading(true)
    try {
      setStages(await getStages())
      setError('')
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  // Chargement au montage du composant
  useEffect(() => {
    let active = true
    getStages()
      .then((data) => {
        if (!active) return
        setStages(data)
        setError('')
      })
      .catch((e) => {
        if (active) setError(e.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  // Villes uniques pour le filtre
  const villes = [...new Set(stages.map((s) => s.ville))]

  // Filtrage par titre + ville
  const filtered = stages.filter(
    (s) =>
      s.titre.toLowerCase().includes(search.toLowerCase()) &&
      (ville === '' || s.ville === ville),
  )

  const resetFilters = () => {
    setSearch('')
    setVille('')
  }

  const handleDetails = async (id) => {
    try {
      setSelected(await getStageById(id))
      setError('')
    } catch (e) {
      setError(e.message)
    }
  }

  const handleSubmit = async (data) => {
    try {
      if (editing) await updateStage(editing.id, data)
      else await createStage(data)
      setShowForm(false)
      setEditing(null)
      await loadStages()
    } catch (e) {
      setError(e.message)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Voulez-vous vraiment supprimer cette offre ?')) return
    try {
      await deleteStage(id)
      setSelected(null)
      await loadStages()
    } catch (e) {
      setError(e.message)
    }
  }

  const startEdit = (stage) => {
    setEditing(stage)
    setShowForm(true)
    setSelected(null)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header total={loading ? undefined : stages.length} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {error && (
          <div className="mb-5 flex items-center justify-between gap-3 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800 ring-1 ring-rose-200">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => setError('')}
              className="text-xs font-semibold text-rose-600 hover:text-rose-800"
            >
              Fermer
            </button>
          </div>
        )}

        {/* Barre de recherche + filtre + réinitialisation + ajout */}
        <section className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-200/90 p-3 sm:p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <svg
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition"
                placeholder="Rechercher par titre..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              aria-label="Filtrer par ville"
              className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-700 focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition md:w-52"
              value={ville}
              onChange={(e) => setVille(e.target.value)}
            >
              <option value="">Toutes les villes</option>
              {villes.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Réinitialiser
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(null)
                  setShowForm(true)
                  setSelected(null)
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition"
              >
                + Ajouter
              </button>
            </div>
          </div>
        </section>

        {showForm && (
          <StageForm
            key={editing?.id ?? 'new'}
            initial={editing}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false)
              setEditing(null)
            }}
          />
        )}

        {/* Détails du stage sélectionné */}
        {selected && (
          <section className="bg-white rounded-2xl ring-1 ring-indigo-200 shadow-lg shadow-indigo-950/5 p-6 mb-6 border-t-4 border-t-indigo-600">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-600/15">
                    {selected.domaine}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                    {selected.duree}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700">
                    {selected.ville}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{selected.titre}</h2>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  {selected.entreprise} — {selected.ville}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 ring-1 ring-slate-200/70">
              {selected.description}
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => startEdit(selected)}
                className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600 transition"
              >
                Modifier
              </button>
              <button
                type="button"
                onClick={() => handleDelete(selected.id)}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 transition"
              >
                Supprimer
              </button>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Fermer
              </button>
            </div>
          </section>
        )}

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-44 rounded-2xl bg-white ring-1 ring-slate-200 p-5 animate-pulse">
                <div className="h-4 w-24 bg-slate-200 rounded mb-4" />
                <div className="h-5 w-3/4 bg-slate-200 rounded mb-2" />
                <div className="h-4 w-1/2 bg-slate-100 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold text-slate-600">
                {filtered.length} résultat(s)
              </p>
            </div>

            {filtered.length === 0 ? (
              <div className="bg-white rounded-2xl ring-1 ring-slate-200 p-10 text-center">
                <p className="text-slate-600 font-medium">
                  Aucune offre ne correspond à votre recherche.
                </p>
                {(search || ville) && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-4 rounded-xl bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100 transition"
                  >
                    Réinitialiser les filtres
                  </button>
                )}
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((s) => (
                  <StageCard key={s.id} stage={s} onDetails={handleDetails} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
