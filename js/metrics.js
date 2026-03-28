// Financial metrics calculations

// Base seed for the LCG PRNG. Seed 42 was chosen as the canonical
// starting point; adding roundNumber ensures each round has a unique
// but fully deterministic sequence of pseudo-random values.
const BASE_SEED = 42;

// Seeded PRNG - Linear Congruential Generator
function seededRandom(seed) {
  let s = seed;
  return function() {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

// Get base asset returns for a round (deterministic)
function getBaseReturns(roundNumber) {
  const rng = seededRandom(BASE_SEED + roundNumber);
  const r1 = rng() * 2 - 1;
  const r2 = rng() * 2 - 1;
  const r3 = rng() * 2 - 1;

  return {
    crypto: 0.08 + r1 * 0.25,    // mean 8%, std 25%
    stocks: 0.03 + r2 * 0.10,    // mean 3%, std 10%
    deposits: 0.012 + r3 * 0.01  // mean 1.2%, std 1%
  };
}

// Get final asset returns after applying event modifiers
function getFinalReturns(roundNumber) {
  const base = getBaseReturns(roundNumber);
  const event = EVENTS[roundNumber - 1];
  const mods = event ? event.modifiers : { crypto: 1, stocks: 1, deposits: 1 };
  return {
    crypto: base.crypto * mods.crypto,
    stocks: base.stocks * mods.stocks,
    deposits: base.deposits * mods.deposits
  };
}

// Calculate portfolio return for a round given allocation percentages
function calcPortfolioReturn(roundNumber, allocation) {
  const returns = getFinalReturns(roundNumber);
  const c = allocation.crypto / 100;
  const s = allocation.stocks / 100;
  const d = allocation.deposits / 100;
  return (c * returns.crypto) + (s * returns.stocks) + (d * returns.deposits);
}

// NPV calculation
// cashFlows: array of capital changes per round
// discountRate per round = 0.0083 (10% annual / 12)
function calcNPV(cashFlows, initialCapital) {
  const r = 0.0083;
  let npv = -initialCapital;
  cashFlows.forEach((cf, i) => {
    npv += cf / Math.pow(1 + r, i + 1);
  });
  return npv;
}

// Sharpe Ratio calculation
// returns: array of portfolio returns per round
// riskFreeRate per round = 0.001
function calcSharpe(returns) {
  if (returns.length < 3) return null;
  const rf = 0.001;
  const excess = returns.map(r => r - rf);
  const mean = excess.reduce((a, b) => a + b, 0) / excess.length;
  const variance = excess.reduce((s, x) => s + (x - mean) ** 2, 0) / excess.length;
  const std = Math.sqrt(variance);
  if (std === 0) return 0;
  return mean / std;
}

// CAGR calculation (annualized)
function calcCAGR(currentCapital, initialCapital, roundsCompleted) {
  if (roundsCompleted === 0) return 0;
  return Math.pow(currentCapital / initialCapital, 12 / roundsCompleted) - 1;
}

// Volatility (rolling std of last 6 rounds)
function calcVolatility(returns) {
  const window = returns.slice(-6);
  if (window.length < 2) return 0;
  const mean = window.reduce((a, b) => a + b, 0) / window.length;
  const variance = window.reduce((s, x) => s + (x - mean) ** 2, 0) / window.length;
  return Math.sqrt(variance);
}

// Compute all metrics given current game state
function computeMetrics(gameState) {
  const { capital, initialCapital, roundReturns, cashFlows, currentRound } = gameState;
  const roundsCompleted = currentRound - 1;

  const npv = calcNPV(cashFlows || [], initialCapital);
  const sharpe = calcSharpe(roundReturns || []);
  const cagr = calcCAGR(capital, initialCapital, roundsCompleted);
  const volatility = calcVolatility(roundReturns || []);

  let profitMargin = null;
  if (gameState.founder && gameState.founder.active) {
    const totalDeployed = gameState.founder.totalDeployed || initialCapital;
    const rev = gameState.founder.monthlyRevenue;
    const burn = gameState.founder.burnRate;
    profitMargin = totalDeployed > 0 ? (rev - burn) / totalDeployed : 0;
  }

  return { npv, sharpe, cagr, volatility, profitMargin };
}
