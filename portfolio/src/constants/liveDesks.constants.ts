// Public dashboards for systems running right now. Each is read-only; most are paper.
export const liveDesks = [
  {
    host: 'sxbet.nishimweprince.dev',
    title: 'SX Bet · Polymarket maker hedge',
    mode: 'Paper',
    detail: 'A pre-registered 7-day test: rest quotes on SX Bet, hedge every fill on Polymarket.',
  },
  {
    host: 'polyus.nishimweprince.dev',
    title: 'Polymarket US · Kalshi gap',
    mode: 'Paper',
    detail: 'Buys 15-minute crypto contracts on Polymarket US when Kalshi prices them higher.',
  },
  {
    host: 'polytest.nishimweprince.dev',
    title: 'Polymarket Endgame',
    mode: 'Paper',
    detail: 'A late-window model on Polymarket 15-minute crypto markets, scored before going live.',
  },
  {
    host: 'combo.nishimweprince.dev',
    title: 'Combo arb monitor',
    mode: 'Paper',
    detail: 'Combinatorial arbitrage across related contracts on Polymarket and Kalshi.',
  },
  {
    host: 'deriv.nishimweprince.dev',
    title: 'Deriv paper trading',
    mode: 'Paper',
    detail: 'Strategy groups traded on live Deriv quotes, with no orders sent.',
  },
  {
    host: 'ic.nishimweprince.dev',
    title: 'IC Markets',
    mode: 'Live',
    detail: 'MT5 strategies on a live account: open positions, executions and signals.',
  },
];
