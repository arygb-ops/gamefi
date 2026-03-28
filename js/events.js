// 24 deterministic market events for FinQuest
const EVENTS = [
  // === PHASE 1: EXPANSION (Rounds 1-6) ===
  {
    round: 1,
    phase: 'expansion',
    title: 'Stabil Böyümə',
    description: 'Azərbaycan iqtisadiyyatı sabit böyümə tendensiyası göstərir. Neft gəlirləri büdcəni dəstəkləyir.',
    arc: null,
    modifiers: { crypto: 1.0, stocks: 1.1, deposits: 1.0 },
    indicators: { gdp: '+3.4%', inflation: '8.2%', depositRate: '10.5%', oilPrice: '$84' }
  },
  {
    round: 2,
    phase: 'expansion',
    title: 'Xarici İnvestisiyalar Artır',
    description: 'Xarici birbaşa investisiyalar ötən ilə nisbətən 18% artıb. İş mühiti yaxşılaşır.',
    arc: null,
    modifiers: { crypto: 1.1, stocks: 1.15, deposits: 1.0 },
    indicators: { gdp: '+3.8%', inflation: '8.0%', depositRate: '10.5%', oilPrice: '$86' }
  },
  {
    round: 3,
    phase: 'expansion',
    title: 'İstehlak Artımı',
    description: 'Ev təsərrüfatlarının real gəlirləri artır, pərakəndə satışlar güclü tempini qoruyur.',
    arc: null,
    modifiers: { crypto: 1.05, stocks: 1.1, deposits: 1.0 },
    indicators: { gdp: '+4.0%', inflation: '8.5%', depositRate: '10.5%', oilPrice: '$85' }
  },
  {
    round: 4,
    phase: 'expansion',
    title: 'ChatGPT Varisi Buraxıldı',
    description: 'Yeni AI modeli iş dünyasını sarsıdır. Tech sektoru rocket kimi qalxır, kripto da AI dalğasından faydalanır.',
    arc: 'ai_boom',
    modifiers: { crypto: 1.6, stocks: 1.35, deposits: 0.95 },
    indicators: { gdp: '+4.5%', inflation: '8.3%', depositRate: '10.2%', oilPrice: '$87' }
  },
  {
    round: 5,
    phase: 'expansion',
    title: 'AI Çip Çatışmazlığı',
    description: 'NVIDIA çiplərinə tələbat rekord həddə çatır. Kripto mining çipi istehsalçıları da qazanır.',
    arc: 'ai_boom',
    modifiers: { crypto: 1.55, stocks: 1.3, deposits: 0.95 },
    indicators: { gdp: '+4.8%', inflation: '8.6%', depositRate: '10.0%', oilPrice: '$88' }
  },
  {
    round: 6,
    phase: 'expansion',
    title: 'AI Tənzimləmə Təklifləri',
    description: 'Avropa AI qanunları hazırlanır. Bazar hələ nikbindir, lakin tənzimləmə riski hiss olunur.',
    arc: 'ai_boom',
    modifiers: { crypto: 1.4, stocks: 1.2, deposits: 1.0 },
    indicators: { gdp: '+4.2%', inflation: '8.9%', depositRate: '10.5%', oilPrice: '$86' }
  },

  // === PHASE 2: PEAK (Rounds 7-12) ===
  {
    round: 7,
    phase: 'peak',
    title: 'Neft Qiyməti Çöküşü',
    description: 'OPEC+ anlaşmazlığı neft qiymətlərini 45 dollara endirdi. Enerji sektoru böhrana girdi.',
    arc: 'energy_crisis',
    modifiers: { crypto: 0.6, stocks: 0.75, deposits: 1.05 },
    indicators: { gdp: '+1.2%', inflation: '9.5%', depositRate: '11.0%', oilPrice: '$45' }
  },
  {
    round: 8,
    phase: 'peak',
    title: 'Enerji Rasionasiyası Başlayır',
    description: 'Bir sıra ölkələr enerji rasionasiyasına keçir. Sənaye istehsalı azalır, inflyasiya artır.',
    arc: 'energy_crisis',
    modifiers: { crypto: 0.65, stocks: 0.78, deposits: 1.05 },
    indicators: { gdp: '+0.5%', inflation: '11.2%', depositRate: '12.0%', oilPrice: '$42' }
  },
  {
    round: 9,
    phase: 'peak',
    title: 'Büdcə Kəsiri Genişlənir',
    description: 'Neft gəlirlərinin azalması ilə dövlət büdcəsi kəsiri 3 misli artdı. İqtisadi geriləmə riski yüksəlir.',
    arc: 'energy_crisis',
    modifiers: { crypto: 0.62, stocks: 0.76, deposits: 1.05 },
    indicators: { gdp: '-0.8%', inflation: '12.0%', depositRate: '12.5%', oilPrice: '$40' }
  },
  {
    round: 10,
    phase: 'peak',
    title: 'Fövqəladə Faiz Artımı',
    description: 'Mərkəzi Bank inflyasiyanı cilovlamaq üçün faiz dərəcəsini kəskin artırdı. Depozitlər cəlbedici oldu.',
    arc: 'energy_crisis',
    modifiers: { crypto: 0.58, stocks: 0.74, deposits: 1.05 },
    indicators: { gdp: '-1.5%', inflation: '13.0%', depositRate: '14.0%', oilPrice: '$38' }
  },
  {
    round: 11,
    phase: 'peak',
    title: 'Mərkəzi Bank Müdaxiləsi',
    description: 'AZN üzərindəki təzyiq güclənir. Valyuta ehtiyatları azalır, spekulyativ satışlar artır.',
    arc: 'devaluation',
    modifiers: { crypto: 1.5, stocks: 0.85, deposits: 0.75 },
    indicators: { gdp: '-2.0%', inflation: '14.5%', depositRate: '14.0%', oilPrice: '$41' }
  },
  {
    round: 12,
    phase: 'peak',
    title: 'AZN Təzyiqə Məruz Qalır',
    description: 'Milli valyutanın dəyəri azalır. İnvestorlar USD-hedged aktivlərə qaçır.',
    arc: 'devaluation',
    modifiers: { crypto: 1.7, stocks: 0.82, deposits: 0.72 },
    indicators: { gdp: '-2.5%', inflation: '16.0%', depositRate: '14.0%', oilPrice: '$43' }
  },

  // === PHASE 3: CORRECTION (Rounds 13-18) ===
  {
    round: 13,
    phase: 'correction',
    title: 'Rəsmi Devalvasiya',
    description: 'AZN 20% devalvasiyaya uğrayır. Kripto USD-hedj kimi qalxır, depozitlər real dəyər itirir.',
    arc: 'devaluation',
    modifiers: { crypto: 1.8, stocks: 0.85, deposits: 0.7 },
    indicators: { gdp: '-3.0%', inflation: '18.0%', depositRate: '15.0%', oilPrice: '$46' }
  },
  {
    round: 14,
    phase: 'correction',
    title: 'Bazar Korreksiyası',
    description: 'Qiymətli kağızlar bazarı 25% aşağı düşdü. Yalnız güclü balans hesabatı olan şirkətlər davam edir.',
    arc: null,
    modifiers: { crypto: 0.8, stocks: 0.75, deposits: 1.02 },
    indicators: { gdp: '-1.8%', inflation: '15.0%', depositRate: '15.0%', oilPrice: '$50' }
  },
  {
    round: 15,
    phase: 'correction',
    title: 'Kredit Böhranı',
    description: 'Banklar kreditləşməni məhdudlaşdırdı. Kiçik biznes maliyyə problemi yaşayır.',
    arc: null,
    modifiers: { crypto: 0.85, stocks: 0.8, deposits: 1.03 },
    indicators: { gdp: '-1.0%', inflation: '14.0%', depositRate: '15.0%', oilPrice: '$52' }
  },
  {
    round: 16,
    phase: 'correction',
    title: 'Stabilləşmə Əlamətləri',
    description: 'İqtisadiyyatda ilk müsbət siqnallar görünür. Hökumət stimul paketi hazırlayır.',
    arc: null,
    modifiers: { crypto: 1.0, stocks: 0.95, deposits: 1.02 },
    indicators: { gdp: '-0.3%', inflation: '12.5%', depositRate: '14.0%', oilPrice: '$56' }
  },
  {
    round: 17,
    phase: 'correction',
    title: 'Hökumət Stimul Paketi',
    description: '₼2 mlrd-lıq stimul paketi elan edildi. İnfrastruktur və texnologiyaya investisiya aparılacaq.',
    arc: null,
    modifiers: { crypto: 1.1, stocks: 1.05, deposits: 1.01 },
    indicators: { gdp: '+0.5%', inflation: '11.0%', depositRate: '13.5%', oilPrice: '$60' }
  },
  {
    round: 18,
    phase: 'correction',
    title: 'Bazar Konsolidasiyası',
    description: 'Zəif şirkətlər bazar konsolidasiyasına məruz qalır. M&A aktivliyi artır.',
    arc: null,
    modifiers: { crypto: 1.05, stocks: 1.1, deposits: 1.01 },
    indicators: { gdp: '+1.0%', inflation: '10.0%', depositRate: '12.5%', oilPrice: '$63' }
  },

  // === PHASE 4: RECOVERY (Rounds 19-24) ===
  {
    round: 19,
    phase: 'recovery',
    title: 'AI Bazarını Canlandırır',
    description: 'Yeni AI nəsli bütün sektorlara yayılır. Texnologiya sektoru liderliyi ələ alır.',
    arc: 'ai_boom',
    modifiers: { crypto: 1.6, stocks: 1.35, deposits: 0.95 },
    indicators: { gdp: '+2.0%', inflation: '9.5%', depositRate: '12.0%', oilPrice: '$66' }
  },
  {
    round: 20,
    phase: 'recovery',
    title: 'AI Çip Sənayi İnqilabı',
    description: 'Yerli AI çip istehsalı başlayır. Fond bazarında tech payları rekord həddə çatır.',
    arc: 'ai_boom',
    modifiers: { crypto: 1.55, stocks: 1.3, deposits: 0.95 },
    indicators: { gdp: '+2.8%', inflation: '9.0%', depositRate: '11.5%', oilPrice: '$70' }
  },
  {
    round: 21,
    phase: 'recovery',
    title: 'AI-dən İdarə Olunan Bazar Rallisi',
    description: 'Avtomatlaşdırma verimlilik artımı gətirir. Bazar geniş cəbhədə qalxır.',
    arc: 'ai_boom',
    modifiers: { crypto: 1.5, stocks: 1.25, deposits: 0.97 },
    indicators: { gdp: '+3.2%', inflation: '8.5%', depositRate: '11.0%', oilPrice: '$74' }
  },
  {
    round: 22,
    phase: 'recovery',
    title: 'AI Tənzimləmə Çərçivəsi',
    description: 'Beynəlxalq AI standartları qəbul edilir. Bazar müəyyənlik qazanır.',
    arc: 'ai_boom',
    modifiers: { crypto: 1.3, stocks: 1.2, deposits: 1.0 },
    indicators: { gdp: '+3.5%', inflation: '8.2%', depositRate: '10.8%', oilPrice: '$78' }
  },
  {
    round: 23,
    phase: 'recovery',
    title: 'Bərpa Möhkəmlənir',
    description: 'İqtisadi göstəricilər böhranaqədərki həddə qayıdır. Kapital axını güclənir.',
    arc: null,
    modifiers: { crypto: 1.2, stocks: 1.15, deposits: 1.0 },
    indicators: { gdp: '+3.8%', inflation: '8.0%', depositRate: '10.5%', oilPrice: '$82' }
  },
  {
    round: 24,
    phase: 'recovery',
    title: 'Yeni Bazar Dövrü',
    description: 'Bütün aktivlər tarazlığa çatır. Növbəti böyümə dövrü başlayır. FinQuest tamamlandı!',
    arc: null,
    modifiers: { crypto: 1.15, stocks: 1.12, deposits: 1.01 },
    indicators: { gdp: '+4.0%', inflation: '7.8%', depositRate: '10.5%', oilPrice: '$84' }
  }
];
