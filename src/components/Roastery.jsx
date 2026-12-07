import Img from './Img.jsx';
import { roastDate } from '../lib/time.js';

// The page's one rich moment: the roast, in three photographs on the dark band.
export default function Roastery() {
  return (
    <section className="roastery" id="roastery" aria-labelledby="roastery-h">
      <div className="wrap roastery__grid">
        <div className="roastery__text">
          <h2 id="roastery-h">Roasted on Mondays, behind the bar</h2>
          <p>The bar shuts on Mondays and the roaster runs all day. Every lot is sorted by hand, roasted in small batches and rested five days before it reaches the grinder.</p>
          <p>Anything older than a fortnight goes into the cold brew, never into your flat white.</p>
          <p className="roastery__stamp">This week&rsquo;s coffee came out of the drum on {roastDate()}</p>
        </div>
        <figure className="roastery__pics">
          <Img id="m62054123" pos="25% 35%" />
          <Img id="m147143894" />
          <Img id="m147143943" pos="42% 55%" />
        </figure>
      </div>
    </section>
  );
}
