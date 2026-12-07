import { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Menu from './components/Menu.jsx';
import ItemSheet from './components/ItemSheet.jsx';
import OrderDrawer from './components/OrderDrawer.jsx';
import Roastery from './components/Roastery.jsx';
import Visit from './components/Visit.jsx';
import Footer from './components/Footer.jsx';
import { useCart } from './lib/cart.js';
import { money } from './data.js';

export default function App() {
  const cart = useCart();
  const [sheetItem, setSheetItem] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const add = useCallback((item, choices, qty) => {
    cart.dispatch({ type: 'add', itemId: item.id, choices, qty });
    setToast({ text: `${item.name} added`, key: Date.now() });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, [cart]);

  // every item opens its sheet: quantity, options and a special request
  const pick = useCallback((item) => setSheetItem(item), []);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  return (
    <>
      <a className="skip" href="#menu">Skip to the menu</a>
      <Header count={cart.count} onOrder={() => setDrawer(true)} />
      <main>
        <Hero />
        <Menu onPick={pick} />
        <Roastery />
        <Visit />
      </main>
      <Footer />

      {cart.count > 0 && !drawer && (
        <button className="orderbar" type="button" onClick={() => setDrawer(true)}>
          <span>View order <span className="orderbar__n">{cart.count}</span></span>
          <span className="num">{money(cart.subtotal)}</span>
        </button>
      )}

      <div className={`toast${toast ? ' is-on' : ''}`} role="status" aria-live="polite">
        {toast && <span key={toast.key}>{toast.text}</span>}
      </div>

      <ItemSheet item={sheetItem} onClose={() => setSheetItem(null)} onAdd={add} />
      <OrderDrawer open={drawer} onClose={() => setDrawer(false)} cart={cart} />
    </>
  );
}
