// Achievement definitions
const ACHIEVEMENTS = [
  { id: 'first_profit', name: 'İlk Qazanc', icon: '🏆', desc: 'İlk raundda mənfəət qazanıldı' },
  { id: 'risk_taker', name: 'Risk Alanı', icon: '🎲', desc: 'Bir raundda 60%+ Kripto' },
  { id: 'safety_first', name: 'Ehtiyatlı', icon: '🛡️', desc: 'Bir raundda 80%+ Depozit' },
  { id: 'diversifier', name: 'Diversifikator', icon: '⚖️', desc: 'Hər aktivə 30-40% paylaşdır' },
  { id: 'crisis_survivor', name: 'Böhran Survivor', icon: '💪', desc: 'Enerji böhranından sağ çıx' },
  { id: 'ai_pioneer', name: 'AI Pioner', icon: '🤖', desc: 'AI Boom dövründə qazanc əldə et' },
  { id: 'founder', name: 'Founder', icon: '🚀', desc: 'Founder rejiminə daxil ol' },
  { id: 'market_master', name: 'Bazar Ustası', icon: '👑', desc: 'Bütün 24 raunu tamamla' },
  { id: 'analyst', name: 'Analitik', icon: '📊', desc: 'Sharpe Ratio > 1.0' },
  { id: 'wealth_builder', name: 'Sərvət İnşaatçısı', icon: '💰', desc: '₼15,000+ kapital' },
  { id: 'positive_npv', name: 'NPV Müsbəti', icon: '📈', desc: 'Müsbət NPV əldə et' },
  { id: 'compound_master', name: 'Compound Ustası', icon: '♾️', desc: '20%+ CAGR əldə et' }
];

// Load persisted achievements from localStorage
function loadAchievements() {
  try {
    return JSON.parse(localStorage.getItem('fq_achievements')) || [];
  } catch { return []; }
}

// Save achievements to localStorage
function saveAchievements(ids) {
  localStorage.setItem('fq_achievements', JSON.stringify(ids));
}

// Unlock an achievement by id, returns true if newly unlocked
function unlockAchievement(id) {
  const earned = loadAchievements();
  if (earned.includes(id)) return false;
  earned.push(id);
  saveAchievements(earned);
  return true;
}

// Check and grant achievements based on game state
function checkAchievements(gameState, roundResult) {
  const newlyUnlocked = [];

  const tryUnlock = (id) => {
    if (unlockAchievement(id)) newlyUnlocked.push(id);
  };

  const round = gameState.currentRound;
  const alloc = gameState.lastAllocation || {};
  const event = EVENTS[round - 2]; // previous round event

  // First profit
  if (round === 2 && roundResult && roundResult.portfolioReturn > 0) tryUnlock('first_profit');

  // Risk taker
  if (alloc.crypto >= 60) tryUnlock('risk_taker');

  // Safety first
  if (alloc.deposits >= 80) tryUnlock('safety_first');

  // Diversifier
  if (alloc.crypto >= 30 && alloc.crypto <= 40 &&
      alloc.stocks >= 30 && alloc.stocks <= 40 &&
      alloc.deposits >= 30 && alloc.deposits <= 40) tryUnlock('diversifier');

  // Crisis survivor: survived energy crisis rounds (7-10) with positive capital growth
  if (round === 11 && gameState.capital > gameState.capitalHistory[6]) tryUnlock('crisis_survivor');

  // AI Pioneer: profit during AI boom rounds
  if (event && event.arc === 'ai_boom' && roundResult && roundResult.portfolioReturn > 0) tryUnlock('ai_pioneer');

  // Founder
  if (gameState.founder && gameState.founder.active) tryUnlock('founder');

  // Market master: completed all 24 rounds
  if (round > 24) tryUnlock('market_master');

  // Analyst: Sharpe > 1.0
  if (gameState.metrics && gameState.metrics.sharpe > 1.0) tryUnlock('analyst');

  // Wealth builder
  if (gameState.capital >= 15000) tryUnlock('wealth_builder');

  // Positive NPV
  if (gameState.metrics && gameState.metrics.npv > 0) tryUnlock('positive_npv');

  // Compound master: CAGR > 20%
  if (gameState.metrics && gameState.metrics.cagr > 0.20) tryUnlock('compound_master');

  return newlyUnlocked;
}

// Calculate Financial IQ Score
function calcFinancialIQ(gameState) {
  const earned = loadAchievements();
  const questDone = Object.keys(loadQuestState()).length;
  const perksUnlocked = (gameState.unlockedPerks || []).length;

  const roi = (gameState.capital - 10000) / 10000;
  const sharpe = (gameState.metrics && gameState.metrics.sharpe) || 0;
  const cagr = (gameState.metrics && gameState.metrics.cagr) || 0;

  let score = 400;
  score += Math.min(200, roi * 200);
  score += Math.min(150, sharpe * 100);
  score += Math.min(100, cagr * 100);
  score += Math.min(150, earned.length * 25);
  score += Math.min(100, questDone * 20);
  score += perksUnlocked * 10;

  score = Math.max(0, Math.min(1000, Math.round(score)));

  let tier, tierAz;
  if (score >= 900) { tier = 'Platinum'; tierAz = 'Maliyyə Dahisi'; }
  else if (score >= 750) { tier = 'Gold'; tierAz = 'Bacarıqlı İnvestor'; }
  else if (score >= 600) { tier = 'Silver'; tierAz = 'İnkişaf edən'; }
  else { tier = 'Bronze'; tierAz = 'Başlanğıc'; }

  return { score, tier, tierAz };
}
