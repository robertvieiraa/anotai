import { createContext, useContext, useEffect, useState } from 'react'
import { load, save } from '../lib/storage'

const STORAGE_KEY = 'anotai:periodos'
const PeriodosContext = createContext(null)

export function PeriodosProvider({ children }) {
  const [periodos, setPeriodos] = useState(() => load(STORAGE_KEY, []))

  useEffect(() => {
    save(STORAGE_KEY, periodos)
  }, [periodos])

  const criar = (nome) =>
    setPeriodos((prev) => [
      { id: crypto.randomUUID(), nome, criadoEm: new Date().toISOString() },
      ...prev,
    ])

  const editar = (id, nome) =>
    setPeriodos((prev) => prev.map((p) => (p.id === id ? { ...p, nome } : p)))

  const excluir = (id) => setPeriodos((prev) => prev.filter((p) => p.id !== id))

  return (
    <PeriodosContext.Provider value={{ periodos, criar, editar, excluir }}>
      {children}
    </PeriodosContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePeriodos() {
  return useContext(PeriodosContext)
}
