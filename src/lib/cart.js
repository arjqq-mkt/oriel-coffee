import { useEffect, useReducer } from 'react';
import { findItem, groupsOf } from '../data.js';

const KEY = 'oriel-order-v2';

// choices: { [groupId]: id for 'one', [ids] for 'any', string for 'text' }
export function defaultChoices(item) {
  const out = {};
  for (const g of groupsOf(item)) out[g.id] = g.type === 'one' ? g.choices[0].id : g.type === 'any' ? [] : '';
  return out;
}

const norm = (v) => (Array.isArray(v) ? [...v].sort().join('+') : String(v ?? '').trim().toLowerCase());
// A line is one item with one set of choices; adding the same again raises its quantity.
export const lineKey = (itemId, choices) =>
  itemId + '|' + Object.keys(choices).sort().map((k) => `${k}:${norm(choices[k])}`).join(',');

export function unitPrice(item, choices) {
  let p = item.price;
  for (const g of groupsOf(item)) {
    if (g.type === 'one') p += g.choices.find((x) => x.id === choices[g.id])?.price || 0;
    if (g.type === 'any') for (const id of choices[g.id] || []) p += g.choices.find((x) => x.id === id)?.price || 0;
  }
  return p;
}

// What the bar reads on the ticket: every choice except a required group left on its first option, then the notes.
export function choiceText(item, choices) {
  const parts = [];
  for (const g of groupsOf(item)) {
    const v = choices[g.id];
    if (g.type === 'one' && v && v !== g.choices[0].id) parts.push(g.choices.find((x) => x.id === v)?.label);
    if (g.type === 'any') for (const id of v || []) parts.push(g.choices.find((x) => x.id === id)?.label);
    if (g.type === 'text' && v && v.trim()) parts.push(`“${v.trim()}”`);
  }
  return parts.filter(Boolean).join(', ');
}

function reducer(state, a) {
  switch (a.type) {
    case 'add': {
      const key = lineKey(a.itemId, a.choices);
      if (state.some((l) => l.key === key)) return state.map((l) => (l.key === key ? { ...l, qty: l.qty + a.qty } : l));
      return [...state, { key, itemId: a.itemId, choices: a.choices, qty: a.qty }];
    }
    case 'qty':
      return state.map((l) => (l.key === a.key ? { ...l, qty: a.qty } : l)).filter((l) => l.qty > 0);
    case 'clear':
      return [];
    default:
      return state;
  }
}

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((l) => findItem(l.itemId) && l.qty > 0) : [];
  } catch {
    return [];
  }
}

export function useCart() {
  const [lines, dispatch] = useReducer(reducer, undefined, load);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* private mode: the order lives for this visit */ }
  }, [lines]);
  const detailed = lines.map((l) => {
    const item = findItem(l.itemId);
    const unit = unitPrice(item, l.choices);
    return { ...l, item, unit, total: unit * l.qty, note: choiceText(item, l.choices) };
  });
  return {
    lines: detailed,
    count: lines.reduce((n, l) => n + l.qty, 0),
    subtotal: detailed.reduce((n, l) => n + l.total, 0),
    dispatch,
  };
}
