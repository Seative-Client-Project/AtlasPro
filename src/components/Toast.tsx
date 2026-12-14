import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { Alert02Icon, CheckmarkCircle02Icon, InformationCircleIcon } from '@hugeicons/core-free-icons';
import { Icon } from './ui';
import { cx } from '../lib/format';

type ToastTone = 'success' | 'info' | 'error';
interface Toast { id: number; message: ReactNode; tone: ToastTone; action?: { label: string; onClick: () => void } }
interface Ctx { show: (message: ReactNode, opts?: { tone?: ToastTone; action?: Toast['action']; duration?: number }) => void }

const ToastCtx = createContext<Ctx>({ show: () => {} });
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<(Toast & { leaving?: boolean })[]>([]);
  const n = useRef(0);
  const dismiss = useCallback((id: number) => {
    setToasts((t) => t.map((x) => (x.id === id ? { ...x, leaving: true } : x)));
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 220);
  }, []);
  const show = useCallback<Ctx['show']>((message, opts = {}) => {
    const id = ++n.current;
    setToasts((t) => [...t.slice(-2), { id, message, tone: opts.tone ?? 'info', action: opts.action }]);
    setTimeout(() => dismiss(id), opts.duration ?? 4200);
  }, [dismiss]);
  const icons = { success: CheckmarkCircle02Icon, info: InformationCircleIcon, error: Alert02Icon };
  return (
    <ToastCtx.Provider value={{ show }}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={cx('toast', `toast--${t.tone}`, t.leaving && 'is-leaving')}>
            <Icon icon={icons[t.tone]} size={20} className="toast__icon" />
            <span className="toast__msg">{t.message}</span>
            {t.action && <button className="toast__action" onClick={() => { t.action!.onClick(); dismiss(t.id); }}>{t.action.label}</button>}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
