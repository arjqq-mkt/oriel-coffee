import Img from './Img.jsx';
import { shop } from '../data.js';
import { status } from '../lib/time.js';

export default function Hero() {
  const s = status();
  return (
    <section className="hero" id="top" aria-labelledby="hero-h">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className={`state${s.open ? ' is-open' : ''}`}><span className="state__dot" aria-hidden="true" />{s.text}</p>
          <h1 id="hero-h">Order ahead from our roastery in {shop.area}</h1>
          <p className="hero__lead">Coffee, pastries and fresh beans, ready at the counter when you walk in. Choose a pickup time and pay when you collect.</p>
          <div className="hero__actions">
            <a className="btn btn--ink btn--lg" href="#menu">Start an order</a>
            <a className="textlink" href="#visit">Hours and location</a>
          </div>
        </div>
        <div className="hero__media">
          <Img id="m61713103" eager pos="58% 45%" />
        </div>
      </div>
    </section>
  );
}
