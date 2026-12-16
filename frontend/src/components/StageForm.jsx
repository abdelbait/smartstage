import { useState } from 'react'

const empty = { titre: '', entreprise: '', ville: '', domaine: '', duree: '', description: '' }

// Formulaire utilisé pour l'ajout ET la modification
export default function StageForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial ?? empty)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(form)
  }

  const input =
    'w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition'
  const label = 'block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5'

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl ring-1 ring-slate-200 shadow-md p-6 mb-6 grid gap-4 sm:grid-cols-2"
    >
      <div className="sm:col-span-2 flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            {initial ? "Modifier l'offre de stage" : 'Ajouter une nouvelle offre'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Renseignez tous les champs pour publier l&apos;offre dans SmartStage.
          </p>
        </div>
      </div>

      <div>
        <label className={label} htmlFor="stage-titre">Titre</label>
        <input
          id="stage-titre"
          className={input}
          name="titre"
          placeholder="Ex : Développeur Full Stack"
          maxLength={150}
          value={form.titre}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label className={label} htmlFor="stage-entreprise">Entreprise</label>
        <input
          id="stage-entreprise"
          className={input}
          name="entreprise"
          placeholder="Ex : TechMaroc"
          maxLength={100}
          value={form.entreprise}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label className={label} htmlFor="stage-ville">Ville</label>
        <input
          id="stage-ville"
          className={input}
          name="ville"
          placeholder="Ex : Rabat"
          maxLength={100}
          value={form.ville}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label className={label} htmlFor="stage-domaine">Domaine</label>
        <input
          id="stage-domaine"
          className={input}
          name="domaine"
          placeholder="Ex : Intelligence Artificielle"
          maxLength={100}
          value={form.domaine}
          onChange={handleChange}
          required
        />
      </div>

      <div className="sm:col-span-2">
        <label className={label} htmlFor="stage-duree">Durée</label>
        <input
          id="stage-duree"
          className={input}
          name="duree"
          placeholder="Ex : 3 mois"
          maxLength={50}
          value={form.duree}
          onChange={handleChange}
          required
        />
      </div>

      <div className="sm:col-span-2">
        <label className={label} htmlFor="stage-description">Description</label>
        <textarea
          id="stage-description"
          className={input}
          name="description"
          placeholder="Décrivez les missions, technologies et objectifs du stage..."
          rows={3}
          value={form.description}
          onChange={handleChange}
          required
        />
      </div>

      <div className="sm:col-span-2 flex flex-wrap justify-end gap-2.5 pt-2 border-t border-slate-100">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
        >
          Annuler
        </button>
        <button
          type="submit"
          className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition"
        >
          Enregistrer
        </button>
      </div>
    </form>
  )
}
