# FinQuest — Maliyyə Simulyatoru

FinQuest is a 24-round financial simulation game built with vanilla HTML, CSS, and JavaScript. Players manage a ₼10,000 portfolio across crypto, stocks, and bank deposits through four economic phases driven by deterministic market events.

## Features

- **24 Deterministic Rounds** across 4 economic phases: Expansion → Peak → Correction → Recovery
- **3 Asset Classes**: Crypto (high risk/reward), Stocks (medium), Deposits (low risk)
- **Market Arcs**: AI Boom, Energy Crisis, AZN Devaluation story arcs spanning multiple rounds
- **Skill Tree**: 5 unlockable perks earned via XP (Insider Info, Tax Shield, Lower Fees, Risk Analytics, Market Timing)
- **Daily Quests**: 5 quests with XP and badge rewards, reset daily
- **12 Achievements**: Unlockable badges persisted in localStorage
- **Founder Mode**: Optional startup simulation with hiring, scaling, and M&A/IPO exit decisions. Default burn rate ₼800/round, seed revenue ₼500/round.
- **Financial Metrics**: NPV, Sharpe Ratio, CAGR, Volatility calculated in real time
- **Financial IQ Score**: 0–1000 score with Bronze/Silver/Gold/Platinum tiers at game end
- **Capital Chart**: Chart.js line chart of portfolio history on final screen
- **Persistent State**: All progress saved to localStorage

## Project Structure

```
gamefi/
├── index.html          # Main game file (all UI, styles, game controller)
├── js/
│   ├── events.js       # 24 market event definitions
│   ├── perks.js        # 5 skill tree perk definitions
│   ├── quests.js       # Daily quest definitions and logic
│   ├── achievements.js # Achievement definitions and unlock logic
│   ├── metrics.js      # NPV, Sharpe, CAGR, Volatility calculations
│   ├── founder.js      # Founder mode mechanics and decisions
│   ├── game.js         # Core game engine (round processing, state management)
│   └── ui.js           # HTML rendering functions
└── README.md
```

## How to Play

1. Open `index.html` in a browser (no server required)
2. Each round, read the market event and economic indicators
3. Allocate your portfolio across Crypto, Stocks, and Deposits (must total 100%)
4. Click **Təsdiqlə** to confirm and see your round result
5. Earn XP to unlock perks; complete quests for bonus XP
6. Optionally enter **Founder Mode** from round 8 onwards
7. After 24 rounds, review your Financial IQ Score and achievements

## Economic Phases

| Phase | Rounds | Theme |
|-------|--------|-------|
| Genişlənmə (Expansion) | 1–6 | Stable growth + AI boom begins |
| Zirvə (Peak) | 7–12 | Energy crisis + devaluation pressure |
| Korreksiya (Correction) | 13–18 | Crash, credit crunch, stabilization |
| Bərpa (Recovery) | 19–24 | AI-driven recovery, new cycle |

## Perks

| Perk | XP Cost | Effect |
|------|---------|--------|
| Daxili Məlumat | 500 | Reduce losses by 15% |
| Vergi Qalxanı | 1,200 | +2.5% bonus on gains |
| Aşağı Tranzaksiya Haqqı | 2,000 | Fee: 0.5% → 0.1% |
| Risk Analitikası | 3,000 | Preview next round's phase |
| Bazar Zamanlama | 4,200 | Skip one negative round (1 use) |

## Technical Notes

- All asset returns are **deterministic** using a seeded LCG PRNG — same allocation always yields same outcome
- Transaction fee: 0.5% per round (0.1% with Lower Fees perk)
- Risk-free rate for Sharpe: 0.1% per round
- Discount rate for NPV: 0.83% per round (10% annual)
- CAGR is annualized assuming 12 rounds = 1 year

## Language

The game UI is in Azerbaijani (az). All event titles, descriptions, and UI labels are in Azerbaijani.
