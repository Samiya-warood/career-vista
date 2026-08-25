import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react'
import './Toast.css'

const ToastContext = createContext(null)

const ICONS = {
  success: CheckCircle2,
  info: Info,
  error: AlertTriangle,
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const counter = useRef(0)

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const notify = useCallback(
    (message, options = {}) => {
      counter.current += 1
      const id = counter.current
      const toast = {
        id,
        message,
        tone: options.tone || 'success',
        description: options.description || '',
        duration: options.duration ?? 3200,
      }
      setToasts((current) => [...current.slice(-2), toast])
      window.setTimeout(() => dismiss(id), toast.duration)
      return id
    },
    [dismiss]
  )

  const value = useMemo(() => ({ notify, dismiss }), [notify, dismiss])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-stack" role="status" aria-live="polite">
        {toasts.map((toast) => {
          const Icon = ICONS[toast.tone] || Info
          return (
            <div key={toast.id} className={`toast toast-${toast.tone}`}>
              <span className="toast-icon">
                <Icon size={18} strokeWidth={2.2} />
              </span>
              <span className="toast-body">
                <span className="toast-message">{toast.message}</span>
                {toast.description && <span className="toast-description">{toast.description}</span>}
              </span>
              <button type="button" className="toast-close" onClick={() => dismiss(toast.id)} aria-label="Dismiss notification">
                <X size={15} />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used inside ToastProvider')
  return context
}

export default ToastProvider
