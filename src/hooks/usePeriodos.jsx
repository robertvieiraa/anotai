import { createContext, useContext, useEffect, useState } from 'react'
import { load, save } from '../lib/storage'

const STORAGE_KEY = 'anotai:periodos'
const PeriodosContext = createContext(null)

// Período: { id, nome, criadoEm, movimentacoes: [{ id, texto, criadoEm }] }
export function PeriodosProvider({ children }) {
  const [periodos, setPeriodos] = useState(() =>
    load(STORAGE_KEY, []).map((p) => ({ movimentacoes: [], ...p })),
  )

  useEffect(() => {
    save(STORAGE_KEY, periodos)
  }, [periodos])

  const atualizarPeriodo = (id, fn) => setPeriodos((prev) => prev.map((p) => (p.id === id ? fn(p) : p)))

  const criar = (nome) =>
    setPeriodos((prev) => [
      { id: crypto.randomUUID(), nome, criadoEm: new Date().toISOString(), movimentacoes: [] },
      ...prev,
    ])

  const editar = (id, nome) => atualizarPeriodo(id, (p) => ({ ...p, nome }))

  const excluir = (id) => setPeriodos((prev) => prev.filter((p) => p.id !== id))

  const adicionarMovimentacao = (periodoId, texto) =>
    atualizarPeriodo(periodoId, (p) => ({
      ...p,
      movimentacoes: [...p.movimentacoes, { id: crypto.randomUUID(), texto, criadoEm: new Date().toISOString() }],
    }))

  const editarMovimentacao = (periodoId, movId, texto) =>
    atualizarPeriodo(periodoId, (p) => ({
      ...p,
      movimentacoes: p.movimentacoes.map((m) => (m.id === movId ? { ...m, texto } : m)),
    }))

  const excluirMovimentacoes = (periodoId, movIds) =>
    atualizarPeriodo(periodoId, (p) => ({
      ...p,
      movimentacoes: p.movimentacoes.filter((m) => !movIds.includes(m.id)),
    }))

  return (
    <PeriodosContext.Provider
      value={{
        periodos,
        criar,
        editar,
        excluir,
        adicionarMovimentacao,
        editarMovimentacao,
        excluirMovimentacoes,
      }}
    >
      {children}
    </PeriodosContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePeriodos() {
  return useContext(PeriodosContext)
}
