import { useState } from 'react';
import Sheet from './Sheet.jsx';
import Stepper from './Stepper.jsx';
import { groupsOf, money } from '../data.js';
import { defaultChoices as defaults, unitPrice } from '../lib/cart.js';

function Group({ g, value: raw, onChange }) {
  const value = raw ?? (g.type === 'any' ? [] : g.type === 'one' ? g.choices[0].id : '');
  const [open, setOpen] = useState(true);
  const required = g.type === 'one';
  const bodyId = `g-${g.id}`;
  const tag = required ? 'Required' : g.max === 1 ? 'Optional, pick one' : 'Optional';

  const toggleAny = (id) => {
    const has = value.includes(id);
    if (has) onChange(value.filter((x) => x !== id));
    else if (g.max === 1) onChange([id]);
    else onChange([...value, id]);
  };

  return (
    <section className="grp">
      <button type="button" className="grp__head" aria-expanded={open} aria-controls={bodyId} onClick={() => setOpen(!open)}>
        <span className="grp__label">{g.label}</span>
        <span className={`grp__tag${required ? ' is-req' : ''}`}>{tag}</span>
        <svg className="grp__chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 10l4-4 4 4" /></svg>
      </button>
      <div className="grp__body" id={bodyId} hidden={!open}>
        {g.type === 'text' ? (
          <input className="grp__text" aria-label={g.label} value={value} placeholder={g.placeholder} maxLength={120} onChange={(e) => onChange(e.target.value)} />
        ) : (
          <div className="choices" role={required ? 'radiogroup' : 'group'} aria-label={g.label}>
            {g.choices.map((c) => {
              const checked = required ? value === c.id : value.includes(c.id);
              return (
                <label className="choice" key={c.id}>
                  <input
                    type={required ? 'radio' : 'checkbox'}
                    className={required ? 'radio' : 'box'}
                    name={g.id}
                    checked={checked}
                    onChange={() => (required ? onChange(c.id) : toggleAny(c.id))}
                  />
                  <span className="choice__label">{c.label}</span>
                  {c.price > 0 && <span className="choice__price num">+{money(c.price)}</span>}
                </label>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default function ItemSheet({ item, onClose, onAdd }) {
  const [last, setLast] = useState(item);
  const [choices, setChoices] = useState(() => (item ? defaults(item) : {}));
  const [qty, setQty] = useState(1);

  // a new item resets the sheet in the same render (React's "adjust state while rendering" pattern);
  // the last item stays on screen while the sheet plays its close transition
  if (item && item !== last) {
    setLast(item);
    setChoices(defaults(item));
    setQty(1);
  }

  const it = item || last;
  const total = it ? unitPrice(it, choices) * qty : 0;

  return (
    <Sheet open={!!item} onClose={onClose} labelledBy="sheet-h">
      {it && (
        <form className="isheet" onSubmit={(e) => { e.preventDefault(); onAdd(it, choices, qty); onClose(); }}>
          <div className="isheet__top">
            <h2 id="sheet-h">{it.name}</h2>
            <p className="isheet__price num">{money(it.price)}</p>
            <p className="isheet__desc">{it.desc}</p>
            <Stepper value={qty} min={1} onChange={setQty} label={it.name} />
          </div>

          <div className="isheet__groups">
            {groupsOf(it).map((g) => (
              <Group key={g.id} g={g} value={choices[g.id]} onChange={(v) => setChoices((s) => ({ ...s, [g.id]: v }))} />
            ))}
          </div>

          <div className="isheet__foot">
            <button className="iconbtn iconbtn--box" type="button" onClick={onClose} aria-label="Close without adding">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
            </button>
            <button className="btn btn--ink btn--lg isheet__add" type="submit">
              <span>Add to order</span>
              <span className="num isheet__total">{money(total)}</span>
            </button>
          </div>
        </form>
      )}
    </Sheet>
  );
}
