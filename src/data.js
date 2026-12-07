// Everything the shop sells and says. Prices are AUD and are placeholders until the real ones are in.

export const shop = {
  name: 'Oriel',
  area: 'Fitzroy',
  city: 'Melbourne',
  mapUrl: 'https://www.openstreetmap.org/search?query=Fitzroy%2C%20Melbourne',
  // Where orders are POSTed as JSON (a form service, a serverless function, your POS's webhook).
  // Empty: the site runs in preview mode and the order goes nowhere; the confirmation says so.
  orderEndpoint: '',
  // day index: 0 Sunday ... 6 Saturday; [open, close] in 24h minutes, null = closed
  hours: {
    0: [8 * 60, 15 * 60],
    1: null,
    2: [7 * 60, 15 * 60],
    3: [7 * 60, 15 * 60],
    4: [7 * 60, 15 * 60],
    5: [7 * 60, 15 * 60],
    6: [8 * 60, 15 * 60],
  },
  hoursText: [
    ['Tuesday to Friday', '7:00 to 15:00'],
    ['Saturday and Sunday', '8:00 to 15:00'],
    ['Monday', 'Closed for roasting'],
  ],
};

// Option groups, in the order the sheet shows them.
// type 'one': pick exactly one (required, the first is preselected)
// type 'any': tick none or several (optional), max limits how many
// type 'text': a short free note (optional)
const c = (id, label, price = 0) => ({ id, label, price });

const size = { id: 'size', label: 'Size', type: 'one', choices: [c('reg', 'Regular, 8 oz'), c('lg', 'Large, 12 oz', 0.7)] };
const milk = {
  id: 'milk', label: 'Milk', type: 'one',
  choices: [c('full', 'Full cream'), c('skim', 'Skim'), c('lf', 'Lactose free'), c('oat', 'Oat', 0.8), c('almond', 'Almond', 0.8), c('soy', 'Soy', 0.8)],
};
const shots = {
  id: 'shots', label: 'Extra shot', type: 'any', max: 1,
  choices: [c('x1', 'Extra single shot', 0.8), c('x2', 'Extra double shot', 1.6)],
};
const decaf = { id: 'decaf', label: 'Decaf', type: 'any', max: 1, choices: [c('decaf', 'Decaf', 0.5), c('half', 'Half decaf', 0.5)] };
const sweet = {
  id: 'sweet', label: 'Sugar and syrup', type: 'any',
  choices: [c('raw', 'Raw sugar'), c('honey', 'Honey', 0.5), c('vanilla', 'House vanilla bean syrup', 1.0), c('maple', 'Maple syrup', 1.0)],
};
const sweetQty = { id: 'sweetQty', label: 'How sweet', type: 'text', placeholder: 'For example, two sugars' };
const temp = { id: 'temp', label: 'Temperature', type: 'any', max: 1, choices: [c('hot', 'Extra hot'), c('warm', 'Warm, for drinking now')] };
const ice = { id: 'ice', label: 'Ice', type: 'one', choices: [c('ice', 'Regular ice'), c('light', 'Light ice')] };
const splash = { id: 'splash', label: 'Milk', type: 'any', max: 1, choices: [c('full', 'Splash of full cream'), c('oat', 'Splash of oat', 0.8)] };
const grind = {
  id: 'grind', label: 'Grind', type: 'one',
  choices: [c('whole', 'Whole bean'), c('espresso', 'For espresso'), c('filter', 'For pour-over'), c('plunger', 'For plunger'), c('moka', 'For moka pot')],
};
const serve = { id: 'serve', label: 'Serve', type: 'one', choices: [c('warm', 'Warmed'), c('room', 'As it is')] };
const butter = { id: 'butter', label: 'On the side', type: 'any', choices: [c('butter', 'Extra salted butter', 0.8), c('jam', 'Apricot jam', 0.8)] };
export const requests = { id: 'requests', label: 'Special requests', type: 'text', placeholder: 'Anything else the bar should know' };

const milkDrink = [size, milk, shots, decaf, sweet, sweetQty, temp];

export const categories = [
  {
    id: 'coffee',
    name: 'Coffee',
    note: 'Pulled from the house blend, roasted on Monday',
    items: [
      { id: 'espresso', name: 'Espresso', desc: 'A double shot, black, in a warm cup.', price: 4.5, options: [shots, decaf, sweet, sweetQty] },
      { id: 'long-black', name: 'Long black', desc: 'A double shot poured over hot water.', price: 5.0, options: [size, shots, decaf, sweet, sweetQty, temp] },
      { id: 'flat-white', name: 'Flat white', desc: 'A double shot with thin, glossy milk.', price: 5.5, options: milkDrink },
      { id: 'latte', name: 'Latte', desc: 'A double shot with more milk and a little foam.', price: 5.5, options: milkDrink },
      { id: 'magic', name: 'Magic', desc: 'A double ristretto in a small cup, filled three quarters with milk.', price: 5.8, options: [milk, decaf, sweet, sweetQty, temp] },
      { id: 'piccolo', name: 'Piccolo', desc: 'A single ristretto topped with milk, in a glass.', price: 4.8, options: [milk, decaf, sweet, sweetQty] },
    ],
  },
  {
    id: 'filter',
    name: 'Filter and cold',
    note: 'Single origins, changed every week',
    items: [
      { id: 'batch', name: 'Batch brew', desc: 'This week’s single origin, brewed fresh every hour.', price: 5.0, options: [size, splash, sweet, sweetQty] },
      { id: 'pour-over', name: 'Pour-over', desc: 'Brewed to order on a V60. Ask the bar what is on.', price: 8.0, options: [] },
      { id: 'cold-brew', name: 'Cold brew', desc: 'Steeped for eighteen hours, served over ice.', price: 6.5, options: [ice, splash, sweet, sweetQty] },
      { id: 'tonic', name: 'Espresso tonic', desc: 'A double shot over tonic, ice and orange peel.', price: 7.0, options: [ice] },
    ],
  },
  {
    id: 'pastry',
    name: 'Pastries',
    note: 'Baked in the back from six each morning',
    items: [
      { id: 'croissant', name: 'Butter croissant', desc: 'Three days from dough to oven.', price: 5.5, options: [serve, butter] },
      { id: 'almond', name: 'Almond croissant', desc: 'Filled with frangipane and baked twice.', price: 7.0, options: [serve, butter] },
      { id: 'cardamom', name: 'Cardamom knot', desc: 'Soft dough twisted with cardamom sugar.', price: 6.0, options: [serve, butter] },
      { id: 'banana', name: 'Banana bread', desc: 'A thick slice, toasted, with salted butter.', price: 6.5, options: [serve, butter] },
    ],
  },
  {
    id: 'beans',
    name: 'Beans to take home',
    note: '250 g bags, roasted this Monday',
    items: [
      { id: 'house', name: 'House blend', desc: 'Brazil and Ethiopia. Dark chocolate and stewed plum. Made for milk.', price: 22.0, options: [grind], roasted: true },
      { id: 'huila', name: 'Huila, Colombia', desc: 'Washed. Red apple, panela and a long sweet finish.', price: 26.0, options: [grind], roasted: true },
      { id: 'guji', name: 'Guji, Ethiopia', desc: 'Natural. Blueberry, jasmine and black tea.', price: 28.0, options: [grind], roasted: true },
      { id: 'decaf', name: 'Decaf, Mexico', desc: 'Mountain water process. Cocoa and toasted almond.', price: 24.0, options: [grind], roasted: true },
    ],
  },
];

export const findItem = (id) => {
  for (const c of categories) for (const i of c.items) if (i.id === id) return i;
  return null;
};

export const money = (n) => `$${n.toFixed(2)}`;

// Every item ends with a free note for the bar, as on any order counter.
export const groupsOf = (item) => [...item.options, requests];
