import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { EllipsisVertical, Pencil, Trash2 } from 'lucide-react'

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
        className="block aspect-square rounded-2xl bg-card transition hover:brightness-110"
        aria-label={`Abrir ${periodo.nome}`}
      />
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
            <div className="absolute right-0 bottom-full z-10 mb-1 w-28 rounded-lg border border-white/15 bg-surface py-1 shadow-lg">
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
