import { createPortal } from 'react-dom'

type ConfirmDialogProps = {
  title: string
  confirmLabel: string
  onConfirm: () => void
  onClose: () => void
}

/** Rendered in <body>, outside the app root, like most dialog libraries do. */
export function ConfirmDialog({ title, confirmLabel, onConfirm, onClose }: ConfirmDialogProps) {
  return createPortal(
    <div className="overlay">
      <div className="dialog" role="dialog" aria-modal="true" aria-label={title}>
        <h2>{title}</h2>
        <div className="toolbar">
          <button onClick={onConfirm}>{confirmLabel}</button>
          <button className="secondary" onClick={onClose}>
            Keep it
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
