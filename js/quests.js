// Daily quest definitions
const QUESTS = [
  {
    id: 'q1',
    title: 'Müvəqqəti Momentum',
    description: '5 ardıcıl mənfəətli raund keç',
    reward: { xp: 500, badge: null },
    criteria: 'consecutive_profitable_5'
  },
  {
    id: 'q2',
    title: 'Kripto Cəsarəti',
    description: 'Hər hansı bir raundda 60%+ kapitalı Kriptoya yatır',
    reward: { xp: 300, badge: 'risk_taker' },
    criteria: 'crypto_allocation_60'
  },
  {
    id: 'q3',
    title: 'Sharpe Ustası',
    description: '3 raund üçün Sharpe Ratio > 1.0 saxla',
    reward: { xp: 400, badge: 'analyst' },
    criteria: 'sharpe_above_1_3rounds'
  },
  {
    id: 'q4',
    title: 'Founder Ruhu',
    description: 'Founder rejimini aktiv et',
    reward: { xp: 600, badge: 'founder' },
    criteria: 'enter_founder_mode'
  },
  {
    id: 'q5',
    title: 'Kapital Artımı',
    description: 'Kapitalını ₼15,000-dən çox artır',
    reward: { xp: 800, badge: 'wealth_builder' },
    criteria: 'capital_above_15000'
  }
];

// Returns today's date key for localStorage
function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

// Load quest completion state from localStorage
function loadQuestState() {
  const key = 'fq_quests_' + getTodayKey();
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch { return {}; }
}

// Save quest completion state to localStorage
function saveQuestState(state) {
  const key = 'fq_quests_' + getTodayKey();
  localStorage.setItem(key, JSON.stringify(state));
}

// Check and update quest progress
function checkQuests(gameState) {
  const completed = loadQuestState();
  let newlyCompleted = [];

  QUESTS.forEach(quest => {
    if (completed[quest.id]) return;

    let done = false;
    switch (quest.criteria) {
      case 'consecutive_profitable_5':
        done = (gameState.consecutiveProfitable || 0) >= 5;
        break;
      case 'crypto_allocation_60':
        done = gameState.lastAllocation && gameState.lastAllocation.crypto >= 60;
        break;
      case 'sharpe_above_1_3rounds':
        done = (gameState.sharpeAbove1Rounds || 0) >= 3;
        break;
      case 'enter_founder_mode':
        done = gameState.founder && gameState.founder.active;
        break;
      case 'capital_above_15000':
        done = gameState.capital >= 15000;
        break;
    }

    if (done) {
      completed[quest.id] = true;
      newlyCompleted.push(quest);
    }
  });

  if (newlyCompleted.length > 0) saveQuestState(completed);
  return { completed, newlyCompleted };
}
