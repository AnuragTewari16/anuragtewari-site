// The menu entry that holds the strategies. Nobody can join yet, so the note says so.
// Once the community opens, change both here.
export const community = { label: 'Join the community', note: 'Not open yet. For now, see how I work.' };

// Each area gets a page, a menu entry and a step in the zooming chart.
// `brand` is the name of the strategy. Change it here and it changes everywhere.
// `state` is the chart's speed: 0 two hours, 1 five months, 2 four years.
export const areas = [
  {
    slug: 'long-term', brand: 'The Vault', name: 'long-term portfolio', state: 2,
    short: 'Built to hold for years. How I choose each part, what I check in a company besides the PE ratio, and how I manage it all.',
    ai: 'going through the fundamentals of a company.',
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
    slug: 'swing-trading', brand: 'The Swing Desk', name: 'swing trades', state: 1,
    short: 'Several signs have to come together before I trade. Then I keep the risk small compared to the possible gain.',
    ai: 'a second look at the chart.',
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
  {
    slug: 'intraday', brand: 'The Fast Lane', name: 'intraday trades', state: 0,
    short: 'A catalyst, a clear side, long or short, and backtested rules. Rules that worked in the past can still lose.',
    ai: 'testing the rules on old data.',
    lead: 'An intraday trade starts and ends on the same day. Everything moves fast, so I want to know what I’m looking for before the move starts.',
    alt: 'Example charts of one day: one-minute candles with a jump after a catalyst, a buy after the first dip and an exit below it, next to the whole day in five-minute candles.',
    how: [
      ['First, a catalyst', 'Something has to be moving the price, like news or company results. Without a reason for the move, I leave it alone.'],
      ['Then a clear side', 'I decide if I’m on the long or the short side before I trade, and I need conviction for it.'],
      ['Two charts, one trade', 'The one-minute chart shows me the move up close. The five-minute chart next to it shows me where that move sits in the day.'],
      ['Rules I have backtested', 'I follow a fixed set of rules and ideas that I have tested on past prices, so I don’t have to invent them while the price is moving.'],
    ],
    honest: 'Fast trades can lose money just as fast. A backtest shows what worked before, and it can’t promise the next trade.',
    tool: { href: '/tools#position-size', label: 'Work out your position size' },
  },
] as const;
