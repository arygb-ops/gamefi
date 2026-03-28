// Skill tree perk definitions
const PERKS = [
  {
    id: 'insider_info',
    name: 'Daxili Məlumat',
    description: 'İstənilən mənfi hadisə raundunda zərəri 15% azaldın',
    xpRequired: 500,
    effect: 'loss_reduction_0.15',
    icon: '🔍'
  },
  {
    id: 'tax_shield',
    name: 'Vergi Qalxanı',
    description: 'Hər raunddakı bütün qazanclara +2.5% bonus əlavə et',
    xpRequired: 1200,
    effect: 'gain_bonus_0.025',
    icon: '🛡️'
  },
  {
    id: 'lower_fees',
    name: 'Aşağı Tranzaksiya Haqqı',
    description: 'Tranzaksiya xərcini 0.5%-dən 0.1%-ə endirin',
    xpRequired: 2000,
    effect: 'fee_reduction',
    icon: '💸'
  },
  {
    id: 'risk_analytics',
    name: 'Risk Analitikası',
    description: 'Növbəti raund hadisə kateqoriyasını əvvəlcədən gör',
    xpRequired: 3000,
    effect: 'preview_next_event',
    icon: '📡'
  },
  {
    id: 'market_timing',
    name: 'Bazar Zamanlama',
    description: 'Oyunda bir dəfə: bir mənfi hadisə raundunu 0% təsirli atlat',
    xpRequired: 4200,
    effect: 'skip_negative_once',
    uses: 1,
    icon: '⚡'
  }
];
