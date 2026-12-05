import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { IconeAdicionar, IconeExcluir, IconeVoltar } from '../components/Icones'
import { usePeriodos } from '../hooks/usePeriodos'
import MovimentacaoModal from '../components/MovimentacaoModal'
import ConfirmarExclusaoModal from '../components/ConfirmarExclusaoModal'

export default function Periodo() {
  const { id } = useParams()
  const { periodos, adicionarMovimentacao, editarMovimentacao, excluirMovimentacao } = usePeriodos()
  const periodo = periodos.find((p) => p.id === id)
  // null = fechado | { modo: 'adicionar' } | { modo: 'editar', mov }
  const [modal, setModal] = useState(null)
  const [excluindoId, setExcluindoId] = useState(null)

  if (!periodo) {
    return (
      <main className="px-5 pt-8">
        <BotaoVoltar />
        <p className="text-white/70">Período não encontrado.</p>
      </main>
    )
  }

  const { movimentacoes } = periodo

  const handleSubmit = (texto) => {
    if (modal.modo === 'editar') editarMovimentacao(periodo.id, modal.mov.id, texto)
    else adicionarMovimentacao(periodo.id, texto)
    setModal(null)
  }

  return (
    <main className="flex min-h-screen flex-col px-4 pt-8 pb-6">
      <BotaoVoltar />
      <div className="flex items-center justify-between gap-3">
        <h1 className="truncate text-[28px] leading-[35px]">{periodo.nome}</h1>
        <button
          onClick={() => setModal({ modo: 'adicionar' })}
          aria-label="Anotar movimentação"
          className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/25 transition hover:opacity-80"
        >
          <IconeAdicionar size={22} />
        </button>
      </div>

      {movimentacoes.length === 0 ? (
        <p className="flex flex-1 items-center justify-center text-white/70">Nenhuma movimentação registrada</p>
      ) : (
        <>
          <ul className="mt-5">
            {movimentacoes.map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-3 rounded-lg px-3 py-3.5 odd:bg-[#444]/30">
                <button
                  onClick={() => setModal({ modo: 'editar', mov: m })}
                  className="min-w-0 flex-1 cursor-pointer text-left text-base leading-5 break-words hover:opacity-80"
                >
                  {m.texto}
                </button>
                <button
                  onClick={() => setExcluindoId(m.id)}
                  aria-label="Excluir movimentação"
                  className="shrink-0 cursor-pointer rounded-full text-red-500/80 hover:opacity-80"
                >
                  <IconeExcluir size={20} />
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-10 text-center text-sm text-white/60">
            Clique na descrição de uma movimentação<br />para editá-la
          </p>
        </>
      )}

      {modal && (
        <MovimentacaoModal
          initialTexto={modal.mov?.texto}
          onSubmit={handleSubmit}
          onClose={() => setModal(null)}
        />
      )}

      {excluindoId && (
        <ConfirmarExclusaoModal
          onConfirm={() => {
            excluirMovimentacao(periodo.id, excluindoId)
            setExcluindoId(null)
          }}
          onClose={() => setExcluindoId(null)}
        />
      )}
    </main>
  )
}

function BotaoVoltar() {
  return (
    <Link to="/" aria-label="Voltar" className="-ml-1.5 mb-5 inline-flex self-start rounded-full p-1 hover:opacity-80">
      <IconeVoltar />
    </Link>
  )
}
