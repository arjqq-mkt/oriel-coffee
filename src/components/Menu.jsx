import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { categories, money } from '../data.js';
import { roastDate } from '../lib/time.js';

export default function Menu({ onPick }) {
  const [active, setActive] = useState(categories[0].id);
  const tabs = useRef(null);
  const [bar, setBar] = useState({ x: 0, w: 0 });
  const roasted = roastDate();

  // the tab of the category on screen follows the scroll
  useEffect(() => {
    const els = categories.map((c) => document.getElementById(`cat-${c.id}`));
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id.slice(4));
      },
      { rootMargin: '-140px 0px -55% 0px' },
    );
    els.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // the underline slides to the active tab and keeps it in view on a phone
  useLayoutEffect(() => {
    const el = tabs.current?.querySelector(`[data-id="${active}"]`);
    if (!el) return;
    setBar({ x: el.offsetLeft, w: el.offsetWidth });
    const box = tabs.current;
    if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: el.offsetLeft - 24, behavior: 'smooth' });
  }, [active]);

  return (
    <section className="menu" id="menu" aria-labelledby="menu-h">
      <div className="wrap">
        <div className="menu__head">
          <h2 id="menu-h">Menu</h2>
          <p>Tap anything to add it. You choose a pickup time at the end.</p>
        </div>
      </div>
      <div className="tabs">
        <div className="wrap">
          <nav className="tabs__row" ref={tabs} aria-label="Menu sections">
            {categories.map((c) => (
              <a key={c.id} data-id={c.id} href={`#cat-${c.id}`} className={active === c.id ? 'is-active' : ''} aria-current={active === c.id ? 'true' : undefined}>
                {c.name}
              </a>
            ))}
            <span className="tabs__bar" style={{ transform: `translateX(${bar.x}px)`, width: bar.w }} aria-hidden="true" />
          </nav>
        </div>
      </div>
      <div className="wrap">
        {categories.map((c) => (
          <div className="cat" id={`cat-${c.id}`} key={c.id}>
            <div className="cat__head">
              <h3>{c.name}</h3>
              <p>{c.note}</p>
            </div>
            <ul className="items">
              {c.items.map((i) => (
                <li key={i.id}>
                  <button className="item" type="button" onClick={() => onPick(i)}>
                    <span className="item__top">
                      <span className="item__name">{i.name}</span>
                      <span className="item__price num">{money(i.price)}</span>
                    </span>
                    <span className="item__desc">{i.desc}</span>
                    {i.roasted && <span className="stamp">Roasted {roasted}</span>}
                    <span className="item__add" aria-hidden="true">
                      <svg viewBox="0 0 16 16"><path d="M8 3.5v9M3.5 8h9" /></svg>
                    </span>
                    <span className="sr">, choose options</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
