import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { IconeAdicionar, IconeExcluir, IconeFechar, IconeMais, IconeSelecionarTudo, IconeVoltar } from '../components/Icones'
import { usePeriodos } from '../hooks/usePeriodos'
import MovimentacaoModal from '../components/MovimentacaoModal'
import ConfirmarExclusaoModal from '../components/ConfirmarExclusaoModal'

export default function Periodo() {
  const { id } = useParams()
  const { periodos, adicionarMovimentacao, editarMovimentacao, excluirMovimentacoes } = usePeriodos()
  const periodo = periodos.find((p) => p.id === id)
  // null = fechado | { modo: 'adicionar' } | { modo: 'editar', mov }
  const [modal, setModal] = useState(null)
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false)
  // Modo de seleção para excluir várias movimentações de uma vez.
  const [selecionando, setSelecionando] = useState(false)
  const [selecionadas, setSelecionadas] = useState([])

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

  const alternarSelecao = (movId) =>
    setSelecionadas((prev) => (prev.includes(movId) ? prev.filter((i) => i !== movId) : [...prev, movId]))

  const todasSelecionadas = movimentacoes.length > 0 && selecionadas.length === movimentacoes.length

  const alternarTudo = () => setSelecionadas(todasSelecionadas ? [] : movimentacoes.map((m) => m.id))

  const sairDaSelecao = () => {
    setSelecionando(false)
    setSelecionadas([])
  }

  return (
    <main className="flex min-h-screen flex-col px-4 pt-8 pb-6">
      <BotaoVoltar />
      <div className="flex min-h-[35px] items-center justify-between gap-3">
        {!selecionando && <h1 className="truncate text-[28px] leading-[35px]">{periodo.nome}</h1>}
        {selecionando ? (
          <div className="flex flex-1 items-center justify-between gap-4">
            {movimentacoes.length > 0 && (
              <button
                onClick={alternarTudo}
                className="flex cursor-pointer items-center gap-2 text-base text-white/80 hover:opacity-80"
              >
                <IconeSelecionarTudo />
                {todasSelecionadas ? 'Desmarcar tudo' : 'Selecionar tudo'}
              </button>
            )}
            <button onClick={sairDaSelecao} className="ml-auto flex cursor-pointer items-center gap-1.5 text-base text-white/80 hover:opacity-80">
              <IconeFechar size={20} />
              Cancelar
            </button>
          </div>
        ) : (
          <MenuOpcoes onDeletarMovimentacoes={() => setSelecionando(true)} podeExcluir={movimentacoes.length > 0} />
        )}
      </div>

      {movimentacoes.length === 0 ? (
        <p className="flex flex-1 items-center justify-center text-white/70">Clique em "+" para adicionar uma movimentação.</p>
      ) : (
        <>
          <ul className="mt-5">
            {movimentacoes.map((m) => {
              const marcada = selecionadas.includes(m.id)
              return (
                <li key={m.id} className="flex items-center justify-between gap-3 rounded-lg px-3 py-3.5 odd:bg-[#444]/30">
                  {selecionando && (
                    <label className="relative flex size-4 shrink-0 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={marcada}
                        onChange={() => alternarSelecao(m.id)}
                        aria-label={`Selecionar ${m.texto}`}
                        className="peer size-4 cursor-pointer appearance-none rounded-full border border-white/60 transition checked:border-brand checked:bg-brand"
                      />
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 hidden size-4 peer-checked:block"
                      >
                        <path d="M6 10.5L8.75 13L14 7" />
                      </svg>
                    </label>
                  )}
                  <button
                    onClick={() => (selecionando ? alternarSelecao(m.id) : setModal({ modo: 'editar', mov: m }))}
                    className="min-w-0 flex-1 cursor-pointer text-left text-base leading-5 break-words hover:opacity-80"
                  >
                    {m.texto}
                  </button>
                </li>
              )
            })}
          </ul>
          <p className={`mt-5 mb-auto text-center text-sm text-white/60 ${selecionando ? 'invisible' : ''}`}>
            Clique na descrição de uma movimentação<br />para editá-la
          </p>
        </>
      )}

      {selecionando ? (
        <button
          onClick={() => setConfirmandoExclusao(true)}
          disabled={selecionadas.length === 0}
          aria-label="Excluir movimentações selecionadas"
          className="sticky bottom-6 z-20 mt-6 flex shrink-0 self-end size-12 cursor-pointer items-center justify-center rounded-full bg-[#C92B2B]/25 text-[#E5484D] shadow-lg transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <IconeExcluir size={26} />
        </button>
      ) : (
        <button
          onClick={() => setModal({ modo: 'adicionar' })}
          aria-label="Anotar movimentação"
          className="sticky bottom-6 z-20 mt-6 flex shrink-0 self-end size-12 cursor-pointer items-center justify-center rounded-full bg-[#444] shadow-lg transition hover:opacity-80"
        >
          <IconeAdicionar size={26} />
        </button>
      )}

      {modal && (
        <MovimentacaoModal
          initialTexto={modal.mov?.texto}
          onSubmit={handleSubmit}
          onClose={() => setModal(null)}
        />
      )}

      {confirmandoExclusao && (
        <ConfirmarExclusaoModal
          title="Deseja excluir esses itens?"
          onConfirm={() => {
            excluirMovimentacoes(periodo.id, selecionadas)
            sairDaSelecao()
            setConfirmandoExclusao(false)
          }}
          onClose={() => setConfirmandoExclusao(false)}
        />
      )}
    </main>
  )
}

function MenuOpcoes({ onDeletarMovimentacoes, podeExcluir }) {
  const [aberto, setAberto] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!aberto) return
    const onClick = (e) => !ref.current?.contains(e.target) && setAberto(false)
    const onKey = (e) => e.key === 'Escape' && setAberto(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [aberto])

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        onClick={() => setAberto((v) => !v)}
        aria-label="Opções"
        aria-expanded={aberto}
        className="flex cursor-pointer rounded-full p-1 hover:opacity-80"
      >
        <IconeMais size={24} />
      </button>
      {aberto && (
        <div className="absolute top-full right-0 z-10 mt-1 w-[130px] overflow-hidden rounded-lg border border-white/15 bg-surface shadow-lg">
          <button
            onClick={() => {
              setAberto(false)
              onDeletarMovimentacoes()
            }}
            disabled={!podeExcluir}
            className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-sm whitespace-nowrap text-red-500 hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <IconeExcluir size={16} /> Excluir
          </button>
        </div>
      )}
    </div>
  )
}

function BotaoVoltar() {
  return (
    <Link to="/" aria-label="Voltar" className="-ml-1.5 mb-5 inline-flex self-start rounded-full p-1 hover:opacity-80">
      <IconeVoltar />
    </Link>
  )
}
