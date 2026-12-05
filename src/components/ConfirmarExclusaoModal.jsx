import Modal from './Modal'

export default function ConfirmarExclusaoModal({ title = 'Deseja deletar este item?', onConfirm, onClose }) {
  return (
    <Modal title={title} submitLabel="Deletar" cancelLabel="Cancelar" danger onSubmit={onConfirm} onClose={onClose}>
      <p className="text-sm text-white/90">Essa ação não pode ser desfeita.</p>
    </Modal>
  )
}
