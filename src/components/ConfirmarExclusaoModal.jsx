import Modal from './Modal'

export default function ConfirmarExclusaoModal({ onConfirm, onClose }) {
  return (
    <Modal title="Deseja deletar este item?" submitLabel="Deletar" danger onSubmit={onConfirm} onClose={onClose}>
      <p className="text-sm text-white/90">Essa ação não pode ser desfeita.</p>
    </Modal>
  )
}
