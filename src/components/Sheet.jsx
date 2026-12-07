import { useEffect, useRef, useState } from 'react';

// A native <dialog> (focus trap, Escape, inert page) that plays its close transition before it unmounts.
// side="center" is the item sheet (a bottom sheet on a phone); side="right" is the order drawer.
export default function Sheet({ open, onClose, side = 'center', labelledBy, children }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(open);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open) {
      setShown(true);
      if (!d.open) d.showModal();
      requestAnimationFrame(() => d.classList.add('is-in'));
    } else if (d.open) {
      d.classList.remove('is-in');
      const done = () => { d.close(); setShown(false); };
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) done();
      else { const t = setTimeout(done, 220); return () => clearTimeout(t); }
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`sheet sheet--${side}`}
      aria-labelledby={labelledBy}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      <div className="sheet__panel">{(open || shown) && children}</div>
    </dialog>
  );
}
