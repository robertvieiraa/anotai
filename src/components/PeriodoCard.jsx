import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { EllipsisVertical, Pencil, Trash2 } from 'lucide-react'

const ITENS_PREVIEW = 6

// Miniatura da capa: as movimentações mais recentes, sumindo num degradê embaixo.
function PreviewMovimentacoes({ movimentacoes }) {
  if (movimentacoes.length === 0) {
    return (
      <span className="absolute inset-0 flex items-center justify-center p-3 text-center text-xs text-white/40">
        Nenhuma movimentação
      </span>
    )
  }

  const recentes = movimentacoes.slice(-ITENS_PREVIEW).reverse()

  return (
    <>
      <ul aria-hidden="true" className="space-y-1.5 p-3 text-[11px] leading-tight text-white/75">
        {recentes.map((m) => (
          <li key={m.id} className="truncate">
            {m.texto}
          </li>
        ))}
      </ul>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-card to-transparent" />
    </>
  )
}

export default function PeriodoCard({ periodo, onEditar, onExcluir }) {
  const [menuAberto, setMenuAberto] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!menuAberto) return
    const onClick = (e) => !menuRef.current?.contains(e.target) && setMenuAberto(false)
    const onKey = (e) => e.key === 'Escape' && setMenuAberto(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [menuAberto])

  const acao = (fn) => () => {
    setMenuAberto(false)
    fn()
  }

  return (
    <div>
      <Link
        to={`/periodos/${periodo.id}`}
        className="relative block aspect-square overflow-hidden rounded-2xl bg-card transition hover:brightness-110"
        aria-label={`Abrir ${periodo.nome}`}
      >
        <PreviewMovimentacoes movimentacoes={periodo.movimentacoes} />
      </Link>
      <div className="mt-2 flex items-center justify-between gap-2">
        <Link to={`/periodos/${periodo.id}`} className="truncate">
          {periodo.nome}
        </Link>
        <div ref={menuRef} className="relative">
          <button
            onClick={() => setMenuAberto((v) => !v)}
            aria-label="Opções"
            aria-expanded={menuAberto}
            className="-mr-1.5 flex cursor-pointer rounded-full p-1 hover:bg-white/10"
          >
            <EllipsisVertical size={18} />
          </button>
          {menuAberto && (
            <div className="absolute right-0 bottom-full z-10 mb-1 w-28 rounded-lg border border-white/15 overflow-hidden bg-surface shadow-lg">
              <button
                onClick={acao(onEditar)}
                className="flex w-full cursor-pointer items-center gap-2 px-3 py-1.5 text-sm hover:bg-white/5"
              >
                <Pencil size={15} /> Editar
              </button>
              <button
                onClick={acao(onExcluir)}
                className="flex w-full cursor-pointer items-center gap-2 px-3 py-1.5 text-sm text-red-500 hover:bg-white/5"
              >
                <Trash2 size={15} /> Excluir
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
