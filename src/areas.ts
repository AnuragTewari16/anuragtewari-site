// Each area gets a page, a menu entry and a step in the zooming chart.
// `state` is the chart's speed: 0 one day, 1 five months, 2 four years.
export const areas = [
  {
    slug: 'long-term', name: 'Long-term portfolio', state: 2,
    short: 'Years. A portfolio with something in every sector, bought in steps, and only trimmed when everyone is excited.',
    lead: 'For me, this is the base for everything else. I want a portfolio I can hold for years, that has a job for every part of it, and that tells me what to do when the market falls.',
    alt: 'Example chart over four years: four buying steps on the way down, and a small sale near the high.',
    how: [
      ['Every part has a job', 'A core of broad funds and strong companies to hold for years. Something that can move differently, like precious metals. A small part for bold ideas. And cash, on purpose.'],
      ['Something in every sector', 'There are eleven. When technology falls, energy or health care can go up. I don’t want one of them to decide how my year goes.'],
      ['I buy in steps', 'I decide the full amount first, split it, and let the next steps wait at lower prices. Then a falling market is a plan and not a shock.'],
      ['I trim, I don’t jump out', 'When a price runs away and everyone wants in, I sell a little. That money waits for the next dip.'],
    ],
    honest: 'No portfolio saves you from red years. A good one only makes sure that a bad year doesn’t force you to sell.',
    tool: { href: '/tools#buying-steps', label: 'Plan your buying steps' },
  },
  {
    slug: 'swing-trading', name: 'Swing trading', state: 1,
    short: 'Days to weeks. I look at the charts in the evening, plan the trade, and then I let it run.',
    lead: 'A swing trade lasts days or weeks. It fits around a normal working day, because the thinking happens in the evening and nobody has to watch a screen all day.',
    alt: 'Example chart: a zone where the price turned several times, a buy near the zone, and an exit just below it.',
    how: [
      ['I look for a place, not a prediction', 'I mark the areas where buyers or sellers showed up before. When the price comes back there, I pay attention.'],
      ['I buy near the zone', 'Close to the zone I find out quickly if I’m wrong, and a small distance to the stop means a small loss.'],
      ['The stop decides the size', 'I start with what I accept to lose. The number of shares comes out of that, not out of how good the chart looks.'],
      ['I take part of the profit early', 'When the price reaches the next area where sellers were waiting, I sell a part and give the rest room.'],
    ],
    honest: 'Zones break all the time, and prices can jump past your stop overnight. That’s why the size matters more than the chart.',
    tool: { href: '/tools#position-size', label: 'Work out your position size' },
  },
] as const;
