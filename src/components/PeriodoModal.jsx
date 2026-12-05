import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

export default function PeriodoModal({ initialNome = '', submitLabel = 'Criar', onSubmit, onClose }) {
  const [nome, setNome] = useState(initialNome)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const handleSubmit = (e) => {
    e.preventDefault()
    const valor = nome.trim()
    if (!valor) return
    onSubmit(valor)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="periodo-modal-title"
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-3xl bg-dialog px-5 pt-6 pb-5"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="periodo-modal-title" className="text-lg">Nome do período</h2>
          <button type="button" onClick={onClose} aria-label="Fechar" className="cursor-pointer text-white/90 hover:text-white">
            <X size={22} />
          </button>
        </div>
        <input
          autoFocus
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Ex: Janeiro"
          maxLength={40}
          className="w-full rounded-xl border border-white/50 bg-transparent px-3 py-2 text-sm placeholder:text-white/50 focus:border-brand focus:outline-none"
        />
        <div className="mt-6 flex justify-center">
          <button
            type="submit"
            disabled={!nome.trim()}
            className="cursor-pointer rounded-md bg-brand px-3.5 py-1.5 text-sm hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitLabel}
          </button>
        </div>
      </form>
    </div>
  )
}
