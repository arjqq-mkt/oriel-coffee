import { useEffect, useMemo, useRef, useState } from 'react';
import Sheet from './Sheet.jsx';
import Stepper from './Stepper.jsx';
import { money, shop } from '../data.js';
import { slots } from '../lib/time.js';

const blank = { pickup: '', name: '', phone: '', note: '' };

function check(f) {
  const e = {};
  if (!f.pickup) e.pickup = 'Choose when you will collect.';
  if (!f.name.trim()) e.name = 'Write the name we call out at the counter.';
  if (f.phone.replace(/\D/g, '').length < 8) e.phone = 'Write a mobile number with at least 8 digits, in case we need to reach you.';
  return e;
}

export default function OrderDrawer({ open, onClose, cart }) {
  const times = useMemo(() => (open ? slots() : []), [open]);
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [placed, setPlaced] = useState(null);
  const [failed, setFailed] = useState('');
  const fields = useRef({});

  useEffect(() => {
    if (open && times.length && !times.some((t) => t.id === form.pickup)) setForm((f) => ({ ...f, pickup: times[0].id }));
  }, [open, times]); // eslint-disable-line react-hooks/exhaustive-deps

  // once the drawer has closed after a placed order, the next open starts a new one
  useEffect(() => {
    if (!open && placed) { const t = setTimeout(() => setPlaced(null), 300); return () => clearTimeout(t); }
  }, [open, placed]);

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }); };

  async function submit(e) {
    e.preventDefault();
    const errs = check(form);
    setErrors(errs);
    const first = ['pickup', 'name', 'phone'].find((k) => errs[k]);
    if (first) { fields.current[first]?.focus(); return; }

    const slot = times.find((t) => t.id === form.pickup);
    const order = {
      number: String(100 + Math.floor(Math.random() * 900)),
      pickup: slot?.label,
      name: form.name.trim(),
      phone: form.phone.trim(),
      note: form.note.trim(),
      lines: cart.lines.map((l) => ({ item: l.item.name, options: l.note, qty: l.qty, total: l.total })),
      total: cart.subtotal,
    };
    setFailed('');
    setSending(true);
    try {
      if (shop.orderEndpoint) {
        const r = await fetch(shop.orderEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(order) });
        if (!r.ok) throw new Error(String(r.status));
      }
      setPlaced({ ...order, preview: !shop.orderEndpoint });
      cart.dispatch({ type: 'clear' });
      setForm(blank);
    } catch {
      setFailed('The order did not go through. Check your connection and place it again, or order at the counter.');
    } finally {
      setSending(false);
    }
  }

  return (
    <Sheet open={open} onClose={onClose} side="right" labelledBy="drawer-h">
      <div className="drawer">
        <div className="drawer__head">
          <h2 id="drawer-h">{placed ? 'Order placed' : 'Your order'}</h2>
          <button className="iconbtn" type="button" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
          </button>
        </div>

        {placed ? (
          <div className="ticket">
            <p className="ticket__label">Order number</p>
            <p className="ticket__no num">{placed.number}</p>
            <p className="ticket__when">Ready {placed.pickup.replace(/^Today, /, 'today at ').replace(/^Tomorrow, /, 'tomorrow at ').replace(/^(\w+day), /, '$1 at ')} at the counter in {shop.area}. We call out {placed.name}.</p>
            <ul className="ticket__lines">
              {placed.lines.map((l, i) => (
                <li key={i}><span>{l.qty} {l.item}{l.options && <small>{l.options}</small>}</span><span className="num">{money(l.total)}</span></li>
              ))}
            </ul>
            <p className="ticket__total"><span>Pay at the counter</span><span className="num">{money(placed.total)}</span></p>
            {placed.preview && <p className="ticket__preview">Preview mode: no order service is connected yet, so this order was not sent to the bar.</p>}
            <button className="btn btn--line btn--lg btn--block" type="button" onClick={onClose}>Back to the menu</button>
          </div>
        ) : cart.count === 0 ? (
          <div className="empty">
            <p>Your order is empty. Add a coffee, a pastry or a bag of beans from the menu.</p>
            <button className="btn btn--line btn--lg" type="button" onClick={onClose}>Browse the menu</button>
          </div>
        ) : (
          <form className="checkout" onSubmit={submit} noValidate>
            <ul className="lines">
              {cart.lines.map((l) => (
                <li className="line" key={l.key}>
                  <div className="line__text">
                    <span className="line__name">{l.item.name}</span>
                    {l.note && <span className="line__note">{l.note}</span>}
                  </div>
                  <span className="line__price num">{money(l.total)}</span>
                  <Stepper value={l.qty} min={0} onChange={(q) => cart.dispatch({ type: 'qty', key: l.key, qty: q })} label={l.item.name} />
                </li>
              ))}
            </ul>

            <div className="field">
              <label htmlFor="f-pickup">Pickup time</label>
              <select id="f-pickup" ref={(el) => (fields.current.pickup = el)} value={form.pickup} onChange={set('pickup')} aria-invalid={!!errors.pickup} aria-describedby="e-pickup">
                {times.map((t) => <option key={t.id} value={t.id}>{t.label}{t.soonest ? ' (soonest)' : ''}</option>)}
              </select>
              {errors.pickup && <p className="field__err" id="e-pickup">{errors.pickup}</p>}
            </div>
            <div className="field">
              <label htmlFor="f-name">Name for the order</label>
              <input id="f-name" ref={(el) => (fields.current.name = el)} autoComplete="given-name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby="e-name" />
              {errors.name && <p className="field__err" id="e-name">{errors.name}</p>}
            </div>
            <div className="field">
              <label htmlFor="f-phone">Mobile</label>
              <input id="f-phone" ref={(el) => (fields.current.phone = el)} type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} aria-invalid={!!errors.phone} aria-describedby="e-phone" />
              {errors.phone && <p className="field__err" id="e-phone">{errors.phone}</p>}
            </div>
            <div className="field">
              <label htmlFor="f-note">Note for the bar <span className="opt-tag">optional</span></label>
              <input id="f-note" value={form.note} onChange={set('note')} placeholder="Extra hot, no lid" />
            </div>

            <div className="checkout__foot">
              <p className="checkout__total"><span>Total, paid at the counter</span><span className="num">{money(cart.subtotal)}</span></p>
              {failed && <p className="field__err" role="alert">{failed}</p>}
              <button className="btn btn--ink btn--lg btn--block" type="submit" disabled={sending}>
                {sending ? 'Placing order' : 'Place order'}
              </button>
            </div>
          </form>
        )}
      </div>
    </Sheet>
  );
}
