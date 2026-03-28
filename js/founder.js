// Founder Mode mechanics
// Note: seededRandom() and BASE_SEED are defined in metrics.js, which is
// loaded before this file in index.html, making them available globally.

const FOUNDER_DECISIONS = [
  {
    id: 'fd_hiring',
    title: 'İşə Götürmə Qərarı',
    description: 'Startup böyüyür. Komandanı genişləndirmək istəyirsiniz?',
    options: [
      {
        id: 'hire_more',
        label: 'Daha çox işə götür',
        desc: 'Burn +₼400/raund, Gəlir +30%',
        effect: (f) => { f.burnRate += 400; f.monthlyRevenue *= 1.3; f.employees += 3; }
      },
      {
        id: 'cut_costs',
        label: 'Xərcləri azalt',
        desc: 'Burn -₼200/raund, Gəlir -10%',
        effect: (f) => { f.burnRate -= 200; f.monthlyRevenue *= 0.9; f.employees -= 1; }
      }
    ]
  },
  {
    id: 'fd_scaling',
    title: 'Miqyaslama Strategiyası',
    description: 'Bazar imkanı açılıb. Hansı böyümə strategiyasını seçirsiniz?',
    options: [
      {
        id: 'aggressive',
        label: 'Aqressiv böyümə',
        desc: 'Gəlir x2, Burn +₼600/raund',
        effect: (f) => { f.monthlyRevenue *= 2; f.burnRate += 600; }
      },
      {
        id: 'organic',
        label: 'Üzvi böyümə',
        desc: 'Gəlir x1.3, Burn sabit',
        effect: (f) => { f.monthlyRevenue *= 1.3; }
      }
    ]
  },
  {
    id: 'fd_exit',
    title: 'Çıxış Yolu',
    description: 'Startupunuz yetkinlik mərhələsinə çatdı. Çıxış strategiyası seçin.',
    options: [
      {
        id: 'ma',
        label: 'M&A (Birləşmə)',
        desc: 'Kapitalı 3x artır (zəmanətli)',
        effect: (f, gs) => {
          gs.capital *= 3;
          f.exitPath = 'ma';
          f.phase = 'exit';
        }
      },
      {
        id: 'ipo',
        label: 'IPO',
        desc: '50% ehtimal: 8x; 50% ehtimal: 0.5x',
        effect: (f, gs) => {
          const rng = seededRandom(BASE_SEED + gs.currentRound);
          const lucky = rng() > 0.5;
          gs.capital *= lucky ? 8 : 0.5;
          f.exitPath = 'ipo';
          f.exitLucky = lucky;
          f.phase = 'exit';
        }
      }
    ]
  }
];

// Initialize founder state
function initFounder() {
  return {
    active: false,
    round: 0,
    burnRate: 800,        // ₼800/round — modest early burn
    monthlyRevenue: 500,  // ₼500/round starting revenue
    employees: 5,
    phase: 'seed',
    exitPath: null,
    totalDeployed: 0,
    decisionIndex: 0
  };
}

// Apply founder mode effects for a round.
// Returns the net capital flow (revenue - burn) to be added by the caller.
function applyFounderRound(founder, currentRound) {
  if (!founder.active || founder.phase === 'exit') return 0;

  const net = founder.monthlyRevenue - founder.burnRate;

  const roundsInFounder = currentRound - founder.round;
  if (roundsInFounder >= 6 && founder.phase === 'seed') founder.phase = 'growth';
  else if (roundsInFounder >= 10 && founder.phase === 'growth') founder.phase = 'scale';

  return net;
}

// Get current founder decision (offered every 2 rounds)
function getFounderDecision(founder, gameState) {
  if (!founder.active || founder.phase === 'exit') return null;
  const roundsIn = gameState.currentRound - founder.round;

  if (gameState.currentRound >= 20 && founder.decisionIndex < 3) {
    return FOUNDER_DECISIONS[2]; // exit path
  }

  if (roundsIn > 0 && roundsIn % 2 === 0 && founder.decisionIndex < 2) {
    return FOUNDER_DECISIONS[founder.decisionIndex];
  }

  return null;
}

// Apply a founder decision option
function applyFounderDecision(decisionId, optionId, founder, gameState) {
  const decision = FOUNDER_DECISIONS.find(d => d.id === decisionId);
  if (!decision) return;
  const option = decision.options.find(o => o.id === optionId);
  if (!option) return;
  option.effect(founder, gameState);
  if (decisionId !== 'fd_exit') founder.decisionIndex++;
}
