import { useEffect, useRef, useState } from 'react';
import { shop } from '../data.js';

export default function Header({ count, onOrder }) {
  // the count steps up with a short pop when something is added
  const [pop, setPop] = useState(false);
  const prev = useRef(count);
  useEffect(() => {
    if (count > prev.current) {
      setPop(true);
      const t = setTimeout(() => setPop(false), 320);
      prev.current = count;
      return () => clearTimeout(t);
    }
    prev.current = count;
  }, [count]);

  return (
    <header className="header">
      <div className="wrap header__bar">
        <a className="wordmark" href="#top" aria-label={`${shop.name}, back to top`}>{shop.name}</a>
        <nav className="header__nav" aria-label="Main">
          <a href="#menu">Menu</a>
          <a href="#roastery">Roastery</a>
          <a href="#visit">Visit</a>
        </nav>
        <button className="btn btn--ink header__order" type="button" onClick={onOrder} aria-label={`Your order, ${count} ${count === 1 ? 'item' : 'items'}`}>
          <svg viewBox="0 0 20 20" aria-hidden="true" className="icon"><path d="M5 6.5h10l-.9 10.5H5.9L5 6.5Z" /><path d="M7.5 6.5V5a2.5 2.5 0 0 1 5 0v1.5" /></svg>
          <span className="header__order-label">Your order</span>
          <span className={`count${pop ? ' is-pop' : ''}`}>{count}</span>
        </button>
      </div>
    </header>
  );
}
