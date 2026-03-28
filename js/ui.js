// UI rendering for FinQuest

// Format currency
function fmtCurrency(val) {
  return '₼' + val.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Format percentage
function fmtPct(val, decimals) {
  decimals = decimals === undefined ? 1 : decimals;
  const sign = val >= 0 ? '+' : '';
  return sign + (val * 100).toFixed(decimals) + '%';
}

// Format Sharpe
function fmtSharpe(val) {
  if (val === null || val === undefined) return 'N/A';
  return val.toFixed(2);
}

// Render XP bar HTML
function renderXPBar(xp) {
  const nextPerk = PERKS.find(p => xp < p.xpRequired);
  const prevXP = nextPerk ? (PERKS[PERKS.indexOf(nextPerk) - 1] || { xpRequired: 0 }).xpRequired : 0;
  const targetXP = nextPerk ? nextPerk.xpRequired : PERKS[PERKS.length - 1].xpRequired;
  const progress = nextPerk ? Math.min(100, ((xp - prevXP) / (targetXP - prevXP)) * 100) : 100;

  return `
    <div class="xp-bar-wrap">
      <div class="xp-bar-label">
        <span class="xp-icon">⚡</span>
        <span>${xp} XP</span>
        ${nextPerk ? `<span class="xp-next">Sonrakı: ${nextPerk.name} (${nextPerk.xpRequired} XP)</span>` : '<span class="xp-next">Bütün perklər açıldı!</span>'}
      </div>
      <div class="xp-bar-track">
        <div class="xp-bar-fill" style="width:${progress}%"></div>
      </div>
    </div>`;
}

// Render phase indicator
function renderPhaseBar(currentRound) {
  const phases = [
    { name: 'Genişlənmə', rounds: '1-6', phase: 'expansion' },
    { name: 'Zirvə', rounds: '7-12', phase: 'peak' },
    { name: 'Korreksiya', rounds: '13-18', phase: 'correction' },
    { name: 'Bərpa', rounds: '19-24', phase: 'recovery' }
  ];
  const currentPhase = getPhaseName(currentRound);

  return phases.map((p, i) => {
    const phaseIdx = phases.findIndex(x => x.phase === currentPhase);
    const isActive = p.phase === currentPhase;
    const isDone = i < phaseIdx;
    const cls = isActive ? 'active' : isDone ? 'done' : '';
    return `
      <div class="phase-step ${cls}">
        <div class="phase-step-inner">
          <div class="phase-step-num">${p.rounds}</div>
          <div class="phase-step-title">${p.name}</div>
        </div>
        ${i < 3 ? '<div class="phase-connector">›</div>' : ''}
      </div>`;
  }).join('');
}

// Render event card
function renderEventCard(event, nextEvent, hasRiskAnalytics) {
  const arcColors = {
    energy_crisis: 'var(--red)',
    ai_boom: 'var(--teal)',
    devaluation: 'var(--amber)'
  };
  const arcNames = {
    energy_crisis: '⚡ Enerji Böhranı',
    ai_boom: '🤖 AI Boom',
    devaluation: '💱 Devalvasiya'
  };

  const arcBadge = event.arc
    ? `<span class="arc-badge" style="background:${arcColors[event.arc]}20;color:${arcColors[event.arc]};border:1px solid ${arcColors[event.arc]}40">${arcNames[event.arc]}</span>`
    : '';

  const nextHint = hasRiskAnalytics && nextEvent
    ? `<div class="next-event-hint">📡 Növbəti raund: <strong>${nextEvent.phase.toUpperCase()}</strong> mərhələsi</div>`
    : '';

  return `
    <div class="event-card">
      <div class="event-header">
        <div>
          <div class="event-round-label">Raund ${event.round} / 24</div>
          <div class="event-title">${event.title}</div>
        </div>
        ${arcBadge}
      </div>
      <div class="event-desc">${event.description}</div>
      ${nextHint}
    </div>`;
}

// Render economy indicators grid
function renderEcoGrid(indicators) {
  const items = [
    { label: 'ÜDM Artımı', val: indicators.gdp, cls: parseFloat(indicators.gdp) >= 0 ? 'green' : 'red' },
    { label: 'İnflyasiya', val: indicators.inflation, cls: 'amber' },
    { label: 'Depozit Dərəcəsi', val: indicators.depositRate, cls: 'blue' },
    { label: 'Neft Qiyməti', val: indicators.oilPrice, cls: 'teal' }
  ];
  return `<div class="eco-grid">
    ${items.map(it => `
      <div class="eco-card ${it.cls}">
        <div class="eco-label">${it.label}</div>
        <div class="eco-val">${it.val}</div>
      </div>`).join('')}
  </div>`;
}

// Render allocation sliders
function renderAllocationPanel(allocation) {
  return `
    <div class="alloc-panel">
      <div class="alloc-header">
        <h3 class="alloc-title">📊 Portfolio Bölgüsü</h3>
        <div class="alloc-sum">Cəm: <span id="allocSumVal">100</span>%</div>
      </div>
      <div class="alloc-sliders">
        ${renderSlider('crypto', 'Kripto', '🪙', 'risk-high', allocation.crypto, 'var(--red)')}
        ${renderSlider('stocks', 'Səhmlər', '📈', 'risk-mid', allocation.stocks, 'var(--amber)')}
        ${renderSlider('deposits', 'Depozitlər', '🏦', 'risk-low', allocation.deposits, 'var(--green)')}
      </div>
      <div class="expected-return" id="expectedReturn">
        Gözlənilən Gəlir Diapazonu: hesablanır...
      </div>
    </div>`;
}

function renderSlider(id, label, icon, riskClass, value, color) {
  const riskLabel = id === 'crypto' ? 'Yüksək Risk' : id === 'stocks' ? 'Orta Risk' : 'Aşağı Risk';
  return `
    <div class="slider-row">
      <div class="slider-label-row">
        <span>${icon} ${label}</span>
        <span class="risk-badge ${riskClass}">${riskLabel}</span>
        <span class="slider-val" id="${id}Val">${value}%</span>
      </div>
      <input type="range" class="asset-slider" id="${id}Slider" min="0" max="100" value="${value}"
        style="--slider-color:${color}" data-asset="${id}" />
    </div>`;
}

// Render metrics panel
function renderMetricsPanel(metrics, capital, initialCapital) {
  if (!metrics) return '';
  const roi = (capital - initialCapital) / initialCapital;
  return `
    <div class="metrics-panel">
      <div class="metrics-header" onclick="toggleMetrics()">
        <span>📊 Maliyyə Metrikalari</span>
        <span id="metricsToggleIcon">▼</span>
      </div>
      <div class="metrics-body" id="metricsBody">
        <div class="metrics-grid">
          <div class="metric-item">
            <div class="metric-label">NPV</div>
            <div class="metric-val ${metrics.npv >= 0 ? 'pos' : 'neg'}">${fmtCurrency(metrics.npv)}</div>
          </div>
          <div class="metric-item">
            <div class="metric-label">Sharpe Ratio</div>
            <div class="metric-val">${fmtSharpe(metrics.sharpe)}</div>
          </div>
          <div class="metric-item">
            <div class="metric-label">CAGR (illik)</div>
            <div class="metric-val ${metrics.cagr >= 0 ? 'pos' : 'neg'}">${fmtPct(metrics.cagr)}</div>
          </div>
          <div class="metric-item">
            <div class="metric-label">Volatillik</div>
            <div class="metric-val">${fmtPct(metrics.volatility)}</div>
          </div>
          <div class="metric-item">
            <div class="metric-label">ROI</div>
            <div class="metric-val ${roi >= 0 ? 'pos' : 'neg'}">${fmtPct(roi)}</div>
          </div>
          ${metrics.profitMargin !== null && metrics.profitMargin !== undefined ? `
          <div class="metric-item">
            <div class="metric-label">Mənfəət Marjası</div>
            <div class="metric-val ${metrics.profitMargin >= 0 ? 'pos' : 'neg'}">${fmtPct(metrics.profitMargin)}</div>
          </div>` : ''}
        </div>
      </div>
    </div>`;
}

// Render skill tree modal content
function renderSkillTree(xp, unlockedPerks) {
  return `
    <div class="skill-tree">
      <div class="skill-xp-display">⚡ ${xp} XP</div>
      ${PERKS.map(perk => {
        const unlocked = unlockedPerks.includes(perk.id);
        return `
          <div class="perk-item ${unlocked ? 'unlocked' : 'locked'}">
            <div class="perk-icon">${unlocked ? '✅' : '🔒'} ${perk.icon}</div>
            <div class="perk-body">
              <div class="perk-name">${perk.name}</div>
              <div class="perk-desc">${perk.description}</div>
              <div class="perk-xp">${perk.xpRequired} XP tələb olunur</div>
            </div>
          </div>`;
      }).join('')}
    </div>`;
}

// Render quests modal content
function renderQuests(completed) {
  return `
    <div class="quests-list">
      ${QUESTS.map(q => {
        const done = completed[q.id];
        return `
          <div class="quest-item ${done ? 'done' : ''}">
            <div class="quest-status">${done ? '✅' : '⏳'}</div>
            <div class="quest-body">
              <div class="quest-title">${q.title}</div>
              <div class="quest-desc">${q.description}</div>
              <div class="quest-reward">+${q.reward.xp} XP${q.reward.badge ? ' · ' + q.reward.badge + ' badge' : ''}</div>
            </div>
          </div>`;
      }).join('')}
    </div>`;
}

// Render founder panel
function renderFounderPanel(founder, gameState) {
  if (!founder.active) return '';
  const decision = getFounderDecision(founder, gameState);
  const net = founder.monthlyRevenue - founder.burnRate;

  return `
    <div class="founder-panel">
      <div class="founder-header">🚀 Founder Rejimi</div>
      <div class="founder-stats">
        <div class="founder-stat"><span>Mərhələ</span><strong>${founder.phase}</strong></div>
        <div class="founder-stat"><span>İşçilər</span><strong>${founder.employees}</strong></div>
        <div class="founder-stat"><span>Burn Rate</span><strong>${fmtCurrency(founder.burnRate)}/raund</strong></div>
        <div class="founder-stat"><span>Aylıq Gəlir</span><strong>${fmtCurrency(founder.monthlyRevenue)}</strong></div>
        <div class="founder-stat"><span>Xalis Axın</span><strong class="${net >= 0 ? 'pos' : 'neg'}">${fmtCurrency(net)}</strong></div>
      </div>
      ${decision ? renderFounderDecision(decision, founder, gameState) : ''}
    </div>`;
}

function renderFounderDecision(decision) {
  return `
    <div class="founder-decision" id="founderDecision">
      <div class="founder-decision-title">${decision.title}</div>
      <div class="founder-decision-desc">${decision.description}</div>
      <div class="founder-options">
        ${decision.options.map(opt => `
          <button class="founder-opt-btn" onclick="makeFounderDecision('${decision.id}','${opt.id}')">
            <div class="founder-opt-label">${opt.label}</div>
            <div class="founder-opt-desc">${opt.desc}</div>
          </button>`).join('')}
      </div>
    </div>`;
}

// Render round result
function renderRoundResult(result, newPerks, newAchievements) {
  const won = result.netReturn >= 0;
  const perkNotifs = newPerks.map(p => `<div class="notif perk-notif">🔓 Yeni Perk: <strong>${p.name}</strong></div>`).join('');
  const achNotifs = newAchievements.map(id => {
    const ach = ACHIEVEMENTS.find(a => a.id === id);
    return ach ? `<div class="notif ach-notif">${ach.icon} Achievement: <strong>${ach.name}</strong></div>` : '';
  }).join('');

  return `
    <div class="round-result ${won ? 'result-win' : 'result-loss'}">
      <div class="result-icon">${won ? '📈' : '📉'}</div>
      <div class="result-main">
        <div class="result-title">${won ? 'Qazanc!' : 'Zərər!'}</div>
        <div class="result-val ${won ? 'pos' : 'neg'}">${won ? '+' : ''}${fmtCurrency(result.netReturn)}</div>
      </div>
      <div class="result-breakdown">
        <div class="rb-row"><span>Brüt Gəlir</span><span class="${result.grossReturn >= 0 ? 'pos' : 'neg'}">${fmtCurrency(result.grossReturn)}</span></div>
        <div class="rb-row"><span>Tranzaksiya Haqqı</span><span class="neg">-${fmtCurrency(result.fee)}</span></div>
        <div class="rb-row"><span>Portfel Gəliri</span><span>${fmtPct(result.portfolioReturn)}</span></div>
      </div>
      <div class="result-asset-returns">
        <div class="rar-title">Aktiv Gəlirləri:</div>
        <div class="rar-row"><span>🪙 Kripto</span><span class="${result.assetReturns.crypto >= 0 ? 'pos' : 'neg'}">${fmtPct(result.assetReturns.crypto)}</span></div>
        <div class="rar-row"><span>📈 Səhmlər</span><span class="${result.assetReturns.stocks >= 0 ? 'pos' : 'neg'}">${fmtPct(result.assetReturns.stocks)}</span></div>
        <div class="rar-row"><span>🏦 Depozitlər</span><span class="${result.assetReturns.deposits >= 0 ? 'pos' : 'neg'}">${fmtPct(result.assetReturns.deposits)}</span></div>
      </div>
      ${perkNotifs}${achNotifs}
    </div>`;
}

// Render final dashboard
function renderFinalDashboard(gameState) {
  const iq = calcFinancialIQ(gameState);
  const earned = loadAchievements();
  const tierColors = { Platinum: '#e2e8f0', Gold: '#f59e0b', Silver: '#94a3b8', Bronze: '#cd7f32' };
  const discountCode = iq.score >= 600 ? `FINQUEST-${iq.tier[0]}-2026` : null;

  return `
    <div class="final-dashboard">
      <div class="section-header">
        <div class="section-eyebrow">OYUN TAMAMLANDI</div>
        <div class="section-title">FinQuest Nəticələri</div>
      </div>

      <div class="final-iq-block" style="border-color:${tierColors[iq.tier]}40">
        <div class="final-iq-score" style="color:${tierColors[iq.tier]}">${iq.score}</div>
        <div class="final-iq-label">Maliyyə IQ Balı</div>
        <div class="final-tier" style="color:${tierColors[iq.tier]}">${iq.tierAz} · ${iq.tier}</div>
        ${iq.score >= 750 ? '<div class="cert-badge">🎓 Sertifikata Uyğun</div>' : ''}
        ${discountCode ? `<div class="discount-code">🎁 Endirim Kodu: <strong>${discountCode}</strong></div>` : ''}
      </div>

      <div class="final-capital">
        <div class="fc-label">Son Kapital</div>
        <div class="fc-val">${fmtCurrency(gameState.capital)}</div>
        <div class="fc-roi ${gameState.capital >= INITIAL_CAPITAL ? 'pos' : 'neg'}">
          ${fmtPct((gameState.capital - INITIAL_CAPITAL) / INITIAL_CAPITAL)} ümumi gəlir
        </div>
      </div>

      <div class="final-metrics">
        <h3>📊 Maliyyə Metrikalari</h3>
        <div class="metrics-grid">
          <div class="metric-item"><div class="metric-label">NPV</div><div class="metric-val ${gameState.metrics.npv >= 0 ? 'pos' : 'neg'}">${fmtCurrency(gameState.metrics.npv)}</div></div>
          <div class="metric-item"><div class="metric-label">Sharpe Ratio</div><div class="metric-val">${fmtSharpe(gameState.metrics.sharpe)}</div></div>
          <div class="metric-item"><div class="metric-label">CAGR</div><div class="metric-val ${gameState.metrics.cagr >= 0 ? 'pos' : 'neg'}">${fmtPct(gameState.metrics.cagr)}</div></div>
          <div class="metric-item"><div class="metric-label">Volatillik</div><div class="metric-val">${fmtPct(gameState.metrics.volatility)}</div></div>
        </div>
      </div>

      <div class="achievements-section">
        <h3>🏆 Nailiyyətlər (${earned.length}/${ACHIEVEMENTS.length})</h3>
        <div class="badges-grid">
          ${ACHIEVEMENTS.map(a => {
            const unlocked = earned.includes(a.id);
            return `<div class="badge-item ${unlocked ? '' : 'locked-badge'}" title="${a.desc}">
              <span class="badge-icon">${a.icon}</span>
              <span class="badge-name">${a.name}</span>
            </div>`;
          }).join('')}
        </div>
      </div>

      <div class="chart-section">
        <h3>📈 Kapital Tarixi</h3>
        <canvas id="finalChart" width="800" height="300"></canvas>
      </div>

      <button class="btn-primary btn-restart" onclick="restartGame()">🔄 Yenidən Başla</button>
    </div>`;
}

// Toggle metrics panel collapse
function toggleMetrics() {
  const body = document.getElementById('metricsBody');
  const icon = document.getElementById('metricsToggleIcon');
  if (body) {
    body.style.display = body.style.display === 'none' ? 'grid' : 'none';
    if (icon) icon.textContent = body.style.display === 'none' ? '▶' : '▼';
  }
}

// Draw final chart using native Canvas API (no external library)
function drawFinalChart(capitalHistory) {
  const canvas = document.getElementById('finalChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.offsetWidth || 800;
  const H = 300;
  canvas.width = W;
  canvas.height = H;

  const pad = { top: 20, right: 20, bottom: 36, left: 68 };
  const pw = W - pad.left - pad.right;
  const ph = H - pad.top - pad.bottom;

  const minVal = Math.min(...capitalHistory);
  const maxVal = Math.max(...capitalHistory);
  const range = maxVal - minVal || 1;

  const xStep = pw / (capitalHistory.length - 1);
  const xOf = (i) => pad.left + i * xStep;
  const yOf = (v) => pad.top + ph - ((v - minVal) / range) * ph;

  // Background
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, W, H);

  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  const gridLines = 5;
  for (let i = 0; i <= gridLines; i++) {
    const y = pad.top + (ph / gridLines) * i;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(W - pad.right, y);
    ctx.stroke();

    // Y labels
    const val = maxVal - ((maxVal - minVal) / gridLines) * i;
    ctx.fillStyle = '#64748b';
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('\u20bc' + Math.round(val).toLocaleString(), pad.left - 6, y + 4);
  }

  // X labels
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'center';
  ctx.font = '11px sans-serif';
  const labelStep = Math.ceil(capitalHistory.length / 8);
  capitalHistory.forEach((_, i) => {
    if (i % labelStep !== 0 && i !== capitalHistory.length - 1) return;
    const label = i === 0 ? 'Ba\u015flan\u011f\u0131c' : 'R' + i;
    ctx.fillText(label, xOf(i), H - pad.bottom + 16);
  });

  // Fill area under line
  const gradient = ctx.createLinearGradient(0, pad.top, 0, pad.top + ph);
  gradient.addColorStop(0, 'rgba(245,158,11,0.18)');
  gradient.addColorStop(1, 'rgba(245,158,11,0.02)');

  ctx.beginPath();
  ctx.moveTo(xOf(0), yOf(capitalHistory[0]));
  capitalHistory.forEach((v, i) => { if (i > 0) ctx.lineTo(xOf(i), yOf(v)); });
  ctx.lineTo(xOf(capitalHistory.length - 1), pad.top + ph);
  ctx.lineTo(xOf(0), pad.top + ph);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.moveTo(xOf(0), yOf(capitalHistory[0]));
  capitalHistory.forEach((v, i) => { if (i > 0) ctx.lineTo(xOf(i), yOf(v)); });
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Dots
  ctx.fillStyle = '#f59e0b';
  capitalHistory.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(xOf(i), yOf(v), 3, 0, Math.PI * 2);
    ctx.fill();
  });
}
