import { shop } from '../data.js';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const pad = (n) => String(n).padStart(2, '0');
export const clock = (mins) => `${Math.floor(mins / 60)}:${pad(mins % 60)}`;

// The shop's local time, whatever the visitor's own time zone is.
export function shopNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-AU', {
    timeZone: 'Australia/Melbourne', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(date);
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, mins: Number(get('hour')) * 60 + Number(get('minute')) };
}

export function status(now = shopNow()) {
  const h = shop.hours[now.day];
  if (h && now.mins >= h[0] && now.mins < h[1] - 15) return { open: true, text: `Open until ${clock(h[1])}` };
  for (let i = 0; i < 7; i++) {
    const day = (now.day + i) % 7;
    const hh = shop.hours[day];
    if (!hh) continue;
    if (i === 0 && now.mins < hh[0]) return { open: false, text: `Opens today at ${clock(hh[0])}` };
    if (i === 1) return { open: false, text: `Opens tomorrow at ${clock(hh[0])}` };
    if (i > 1) return { open: false, text: `Opens ${DAYS[day]} at ${clock(hh[0])}` };
  }
  return { open: false, text: 'Closed' };
}

// Pickup slots: the next 10-minute mark at least 10 minutes away, every 15 minutes, until 15 minutes before close.
// When the bar is shut, the slots of the next day it opens.
export function slots(now = shopNow()) {
  for (let i = 0; i < 7; i++) {
    const day = (now.day + i) % 7;
    const h = shop.hours[day];
    if (!h) continue;
    let start = h[0] + 10;
    if (i === 0) start = Math.max(start, Math.ceil((now.mins + 10) / 10) * 10);
    const out = [];
    for (let m = start; m <= h[1] - 15; m += 15) out.push(m);
    if (!out.length) continue;
    const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DAYS[day];
    return out.map((m, n) => ({ id: `${day}-${m}`, label: `${label}, ${clock(m)}`, soonest: i === 0 && n === 0 }));
  }
  return [];
}

// The Monday the current beans came off the roaster.
export function roastDate(date = new Date()) {
  const d = new Date(date);
  const back = (d.getDay() + 6) % 7; // days since Monday
  d.setDate(d.getDate() - back);
  return new Intl.DateTimeFormat('en-AU', { weekday: 'long', day: 'numeric', month: 'long' }).format(d);
}
