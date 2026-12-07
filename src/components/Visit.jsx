import Img from './Img.jsx';
import { shop } from '../data.js';

export default function Visit() {
  return (
    <section className="visit" id="visit" aria-labelledby="visit-h">
      <div className="wrap visit__grid">
        <div className="visit__media"><Img id="m189498721" pos="45% 60%" /></div>
        <div className="visit__text">
          <h2 id="visit-h">Collect from the bar in {shop.area}</h2>
          <p className="visit__lead">Orders wait on the shelf by the door with your name on the cup. Walk-ins are welcome too.</p>
          <dl className="hours">
            {shop.hoursText.map(([d, t]) => (
              <div key={d}><dt>{d}</dt><dd className="num">{t}</dd></div>
            ))}
          </dl>
          <a className="textlink" href={shop.mapUrl}>See {shop.area} on the map</a>
        </div>
      </div>
    </section>
  );
}
