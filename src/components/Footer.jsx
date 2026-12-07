import { shop } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <span className="wordmark wordmark--sm">{shop.name}</span>
        <span className="footer__meta">Coffee bar and roastery, {shop.area}, {shop.city}</span>
        <a className="footer__meta textlink" href="credits.html">Photograph credits</a>
      </div>
    </footer>
  );
}
