import { useState } from 'react'
import Modal, { inputClass } from './Modal'

export default function PeriodoModal({ initialNome = '', submitLabel = 'Criar', onSubmit, onClose }) {
  const [nome, setNome] = useState(initialNome)

  return (
    <Modal
      title="Nome do período"
      submitLabel={submitLabel}
      submitDisabled={!nome.trim()}
      onSubmit={() => onSubmit(nome.trim())}
      onClose={onClose}
    >
      <input
        autoFocus
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Ex: Janeiro"
        maxLength={40}
        className={inputClass}
      />
    </Modal>
  )
}
