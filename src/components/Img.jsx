import credits from '../credits.json';

const FILE = {
  m61713103: 'photo-m61713103-1280.jpg',
  m189498721: 'photo-m189498721.jpg',
  m61714648: 'photo-m61714648-500.jpg',
  m201752739: 'photo-m201752739-960.jpg',
  m62054123: 'photo-m62054123-960.jpg',
  m147143894: 'photo-m147143894-1200.webp',
  m147143943: 'photo-m147143943.jpg',
  m147143898: 'photo-m147143898-1200.webp',
  m61713028: 'photo-m61713028.jpg',
  m187311853: 'photo-m187311853-1200.webp',
  m28989985: 'photo-m28989985-1200.webp',
  m61713362: 'photo-m61713362.jpg',
};
const ALT = Object.fromEntries(credits.map((c) => [c.id, c.alt]));

// Stand-in photographs from Wikimedia Commons; swap the files in public/img for the shop's own.
export default function Img({ id, eager, pos, className }) {
  return (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}img/${FILE[id]}`}
      alt={ALT[id]}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      style={pos ? { objectPosition: pos } : undefined}
    />
  );
}
