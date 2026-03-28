// Main Game Engine for FinQuest

const INITIAL_CAPITAL = 10000;
const TRANSACTION_FEE_NORMAL = 0.005; // 0.5%
const TRANSACTION_FEE_REDUCED = 0.001; // 0.1% with lower_fees perk
const TAX_SHIELD_BONUS = 0.025;       // +2.5% bonus on gains from Tax Shield perk

// Initialize a fresh game state
function initGameState() {
  return {
    capital: INITIAL_CAPITAL,
    initialCapital: INITIAL_CAPITAL,
    currentRound: 1,
    phase: 'expansion',
    xp: 0,
    unlockedPerks: [],
    perkUses: {},
    capitalHistory: [INITIAL_CAPITAL],
    roundReturns: [],
    cashFlows: [],
    consecutiveProfitable: 0,
    sharpeAbove1Rounds: 0,
    lastAllocation: null,
    metrics: null,
    founder: initFounder(),
    skipNextNegative: false,
    gameOver: false,
    showResult: false,
    lastResult: null
  };
}

// Load game state from localStorage
function loadGameState() {
  try {
    const raw = localStorage.getItem('fq_game_state');
    if (!raw) return null;
    return JSON.parse(raw);
  } catch { return null; }
}

// Save game state to localStorage
function saveGameState(state) {
  localStorage.setItem('fq_game_state', JSON.stringify(state));
}

// Reset game state
function resetGameState() {
  localStorage.removeItem('fq_game_state');
  return initGameState();
}

// Determine current market phase name
function getPhaseName(round) {
  if (round <= 6) return 'expansion';
  if (round <= 12) return 'peak';
  if (round <= 18) return 'correction';
  return 'recovery';
}

// Check and unlock perks based on XP
function checkPerks(gameState) {
  const newlyUnlocked = [];
  PERKS.forEach(perk => {
    if (!gameState.unlockedPerks.includes(perk.id) && gameState.xp >= perk.xpRequired) {
      gameState.unlockedPerks.push(perk.id);
      newlyUnlocked.push(perk);
    }
  });
  return newlyUnlocked;
}

// Process a round with the given allocation
// allocation: { crypto: number, stocks: number, deposits: number } (must sum to 100)
function processRound(gameState, allocation) {
  const round = gameState.currentRound;

  let portfolioReturn = calcPortfolioReturn(round, allocation);

  // Apply market_timing perk: skip negative rounds
  if (gameState.skipNextNegative && portfolioReturn < 0) {
    portfolioReturn = 0;
    gameState.skipNextNegative = false;
  }

  // Apply insider_info perk: reduce losses
  if (gameState.unlockedPerks.includes('insider_info') && portfolioReturn < 0) {
    portfolioReturn *= 0.85;
  }

  // Apply tax_shield perk: bonus on gains
  if (gameState.unlockedPerks.includes('tax_shield') && portfolioReturn > 0) {
    portfolioReturn += TAX_SHIELD_BONUS;
  }

  // Transaction fee
  const feeRate = gameState.unlockedPerks.includes('lower_fees')
    ? TRANSACTION_FEE_REDUCED
    : TRANSACTION_FEE_NORMAL;
  const fee = gameState.capital * feeRate;

  // Calculate capital change
  const grossReturn = gameState.capital * portfolioReturn;
  const netReturn = grossReturn - fee;
  let newCapital = gameState.capital + netReturn;

  // Founder mode effects: apply burn/revenue adjustments directly to newCapital
  let founderNetFlow = 0;
  if (gameState.founder && gameState.founder.active) {
    founderNetFlow = applyFounderRound(gameState.founder, gameState.currentRound);
    newCapital += founderNetFlow;
  }

  // Build round result
  const result = {
    round,
    event: EVENTS[round - 1],
    allocation,
    portfolioReturn,
    grossReturn,
    fee,
    netReturn: netReturn + founderNetFlow,
    capitalBefore: gameState.capital,
    capitalAfter: newCapital,
    assetReturns: getFinalReturns(round)
  };

  // Update game state
  gameState.capital = newCapital;
  gameState.lastAllocation = allocation;
  gameState.capitalHistory.push(newCapital);
  gameState.roundReturns.push(portfolioReturn);
  gameState.cashFlows.push(netReturn);
  gameState.currentRound++;
  gameState.phase = getPhaseName(gameState.currentRound);

  // XP
  gameState.xp += 100; // base per round
  if (portfolioReturn > 0) {
    gameState.xp += 200;
    gameState.consecutiveProfitable++;
  } else {
    gameState.consecutiveProfitable = 0;
  }

  // Sharpe tracking for quests
  const sharpe = calcSharpe(gameState.roundReturns);
  if (sharpe !== null && sharpe > 1.0) {
    gameState.sharpeAbove1Rounds++;
  } else if (sharpe !== null) {
    gameState.sharpeAbove1Rounds = 0;
  }

  // Update metrics
  gameState.metrics = computeMetrics(gameState);

  // Check perks
  const newPerks = checkPerks(gameState);

  // Check quests
  const questResult = checkQuests(gameState);
  gameState.xp += questResult.newlyCompleted.reduce((s, q) => s + q.reward.xp, 0);

  // Check achievements
  const newAchievements = checkAchievements(gameState, result);

  // Mark game over after round 24
  if (gameState.currentRound > 24) {
    gameState.gameOver = true;
  }

  gameState.showResult = true;
  gameState.lastResult = { result, newPerks, newAchievements, questResult };

  saveGameState(gameState);

  return { result, newPerks, newAchievements, questResult };
}
