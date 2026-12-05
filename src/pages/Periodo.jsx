import { Link, useParams } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { usePeriodos } from '../hooks/usePeriodos'

export default function Periodo() {
  const { id } = useParams()
  const { periodos } = usePeriodos()
  const periodo = periodos.find((p) => p.id === id)

  return (
    <main className="px-5 pt-8 pb-28">
      <Link to="/" aria-label="Voltar" className="mb-4 inline-flex rounded-full p-1 -ml-1 hover:bg-white/10">
        <ArrowLeft size={24} />
      </Link>
      {periodo ? (
        <h1 className="text-3xl">{periodo.nome}</h1>
      ) : (
        <p className="text-white/70">Período não encontrado.</p>
      )}
    </main>
  )
}
