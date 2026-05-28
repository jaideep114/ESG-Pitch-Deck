import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';

type InfoDrawerProps = {
  title: string;
  eyebrow?: string;
  children: ReactNode;
  open: boolean;
  onClose: () => void;
};

export function InfoDrawer({ title, eyebrow, children, open, onClose }: InfoDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();

    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose, open]);

  return (
    <div
      className={`fixed inset-0 z-50 transition duration-300 ${
        open ? 'pointer-events-auto bg-black/45' : 'pointer-events-none bg-transparent'
      }`}
      aria-hidden={!open}
      role="presentation"
      onMouseDown={onClose}
    >
      <div
        className={`absolute inset-y-0 right-0 flex w-full max-w-md transform flex-col border-l border-cyan/20 bg-ink/95 p-6 shadow-glow backdrop-blur-2xl transition duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-esg">{eyebrow}</p>
            )}
            <h3 className="mt-3 text-2xl font-semibold text-white">{title}</h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-md border border-white/10 bg-white/5 p-2 text-white transition hover:border-cyan/60 hover:text-cyan"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="deck-scrollbar mt-8 overflow-y-auto pr-2 text-sm leading-7 text-steel">
          {children}
        </div>
      </div>
    </div>
  );
}
