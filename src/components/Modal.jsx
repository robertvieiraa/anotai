import { useEffect } from 'react'
import { IconeFechar } from './Icones'

export default function Modal({ title, submitLabel, cancelLabel, submitDisabled, danger, onSubmit, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  // Trava a rolagem da página enquanto o modal está aberto
  useEffect(() => {
    const { overflow, paddingRight } = document.body.style
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    return () => {
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!submitDisabled) onSubmit()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onSubmit={handleSubmit}
        className="w-[320px] max-w-full rounded-[20px] bg-dialog px-5 pt-6 pb-5"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="modal-title" className="text-lg leading-[23px] font-medium">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Fechar" className="cursor-pointer text-white/90 hover:opacity-80">
            <IconeFechar />
          </button>
        </div>
        {children}
        <div className="mt-6 flex justify-center gap-3">
          {cancelLabel && (
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-md border border-white/50 px-3.5 py-1.5 text-sm hover:opacity-80"
            >
              {cancelLabel}
            </button>
          )}
          <button
            type="submit"
            disabled={submitDisabled}
            className={`cursor-pointer rounded-md px-3.5 py-1.5 text-sm enabled:hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50 ${danger ? 'bg-[#C92B2B]' : 'bg-brand'}`}
          >
            {submitLabel}
          </button>
        </div>
      </form>
    </div>
  )
}

export const inputClass =
  'w-full rounded-[10px] border border-white/50 bg-transparent px-3 py-[10px] text-base leading-5 placeholder:text-white/50 focus:border-white focus:outline-none'
