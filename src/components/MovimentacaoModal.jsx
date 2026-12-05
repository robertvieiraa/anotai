import { useEffect, useRef, useState } from 'react'
import Modal, { inputClass } from './Modal'
import { load, save } from '../lib/storage'

const VALOR_PADRAO = 'Saída: R$ '
const PREF_KEY = 'anotai:exibirValorPadrao'

// Sem initialTexto = adicionando; com initialTexto = editando.
export default function MovimentacaoModal({ initialTexto, onSubmit, onClose }) {
  const editando = initialTexto !== undefined
  const [exibirPadrao, setExibirPadrao] = useState(() => load(PREF_KEY, true))
  const [texto, setTexto] = useState(() => (editando ? initialTexto : exibirPadrao ? VALOR_PADRAO : ''))
  const inputRef = useRef(null)

  // Foca com o cursor no fim do texto, pronto para digitar o valor.
  useEffect(() => {
    const el = inputRef.current
    el.focus()
    el.setSelectionRange(el.value.length, el.value.length)
  }, [exibirPadrao])

  const alterarPadrao = (exibir) => {
    setExibirPadrao(exibir)
    save(PREF_KEY, exibir)
    setTexto((t) => {
      if (exibir) return t.startsWith(VALOR_PADRAO) ? t : VALOR_PADRAO + t
      return t.startsWith(VALOR_PADRAO) ? t.slice(VALOR_PADRAO.length) : t
    })
  }

  const valido = texto.trim() !== ''

  return (
    <Modal
      title={editando ? 'Editar movimentação' : 'Anotar movimentação'}
      submitLabel={editando ? 'Salvar' : 'Adicionar'}
      submitDisabled={!valido}
      onSubmit={() => onSubmit(texto.trim())}
      onClose={onClose}
    >
      <input
        ref={inputRef}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Ex: Saída: R$ 50 - compra"
        maxLength={120}
        className={inputClass}
      />
      {!editando && (
        <fieldset className="mt-5 text-sm leading-[18px]">
          <legend>Exibir valor padrão:</legend>
          <div className="mt-1 flex gap-4 text-xs">
            {[
              [true, 'Sim'],
              [false, 'Não'],
            ].map(([valor, label]) => (
              <label key={label} className="flex cursor-pointer items-center gap-1.5">
                <input
                  type="radio"
                  name="exibir-padrao"
                  checked={exibirPadrao === valor}
                  onChange={() => alterarPadrao(valor)}
                  className="size-3.5 cursor-pointer appearance-none rounded-full border border-white/60 checked:border-white checked:bg-white checked:shadow-[inset_0_0_0_2px_var(--color-dialog)]"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      )}
    </Modal>
  )
}
