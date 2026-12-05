import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { EllipsisVertical, Pencil, Trash2 } from 'lucide-react'

const ITENS_PREVIEW = 6

const formatarData = (iso) =>
  new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' })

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
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-surface to-transparent" />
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
        className="relative block aspect-square overflow-hidden rounded-2xl border border-white/50 transition hover:opacity-80"
        aria-label={`Abrir ${periodo.nome}`}
      >
        <PreviewMovimentacoes movimentacoes={periodo.movimentacoes} />
      </Link>
      <div className="mt-2 flex items-center justify-between gap-2">
        <Link to={`/periodos/${periodo.id}`} className="truncate text-base leading-5">
          {periodo.nome}
        </Link>
        <div ref={menuRef} className="relative">
          <button
            onClick={() => setMenuAberto((v) => !v)}
            aria-label="Opções"
            aria-expanded={menuAberto}
            className="-mr-1.5 flex cursor-pointer rounded-full p-1 hover:opacity-80"
          >
            <EllipsisVertical size={18} />
          </button>
          {menuAberto && (
            <div className="absolute right-0 bottom-full z-10 mb-1 w-[130px] overflow-hidden rounded-lg border border-white/15 bg-surface shadow-lg">
              {periodo.criadoEm && (
                <p className="border-b border-white/10 px-3 py-2 text-xs whitespace-nowrap text-white/60">
                  Criado em {formatarData(periodo.criadoEm)}
                </p>
              )}
              <button
                onClick={acao(onEditar)}
                className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-sm hover:opacity-80"
              >
                <Pencil size={15} /> Editar
              </button>
              <button
                onClick={acao(onExcluir)}
                className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-sm text-red-500 hover:opacity-80"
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
