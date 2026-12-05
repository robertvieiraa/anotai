import { useState } from 'react'
import { Plus } from 'lucide-react'
import { usePeriodos } from '../hooks/usePeriodos'
import PeriodoCard from '../components/PeriodoCard'
import PeriodoModal from '../components/PeriodoModal'
import ConfirmarExclusaoModal from '../components/ConfirmarExclusaoModal'
import Footer from '../components/Footer'

function saudacao() {
  const h = new Date().getHours()
  if (h >= 5 && h < 12) return 'Bom dia'
  if (h >= 12 && h < 18) return 'Boa tarde'
  return 'Boa noite'
}

export default function Home() {
  const { periodos, criar, editar, excluir } = usePeriodos()
  // null = fechado | { modo: 'criar' } | { modo: 'editar', periodo }
  const [modal, setModal] = useState(null)
  const [excluindoId, setExcluindoId] = useState(null)

  const handleSubmit = (nome) => {
    if (modal.modo === 'editar') editar(modal.periodo.id, nome)
    else criar(nome)
    setModal(null)
  }

  return (
    <>
    <main className="flex min-h-screen flex-col px-5 pt-8 pb-28">
      <h1 className="text-3xl">{saudacao()}</h1>

      {periodos.length === 0 ? (
        <p className="flex flex-1 items-center justify-center text-white/70">Nenhum período criado ainda</p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5">
          {periodos.map((p) => (
            <PeriodoCard
              key={p.id}
              periodo={p}
              onEditar={() => setModal({ modo: 'editar', periodo: p })}
              onExcluir={() => setExcluindoId(p.id)}
            />
          ))}
        </div>
      )}

      <button
        onClick={() => setModal({ modo: 'criar' })}
        aria-label="Criar período"
        className="fixed right-[max(1.25rem,calc(50%-195px+1.25rem))] bottom-6 flex size-14 cursor-pointer items-center justify-center rounded-full bg-brand shadow-lg transition hover:brightness-110"
      >
        <Plus size={30} strokeWidth={1.75} />
      </button>

      {modal && (
        <PeriodoModal
          initialNome={modal.periodo?.nome}
          submitLabel={modal.modo === 'editar' ? 'Salvar' : 'Criar'}
          onSubmit={handleSubmit}
          onClose={() => setModal(null)}
        />
      )}

      {excluindoId && (
        <ConfirmarExclusaoModal
          onConfirm={() => {
            excluir(excluindoId)
            setExcluindoId(null)
          }}
          onClose={() => setExcluindoId(null)}
        />
      )}
    </main>
    <Footer />
    </>
  )
}
