import { taskHorizons } from './task-horizons-data.js';
import { getLanguage } from './i18n.js';
import { escapeHtml as e } from './selectors.js';

const MS_DAY = 86400000;
const RANGE_DAYS = { '6m': 183, '1y': 365, '2y': 730, '5y': 1826 };

const SERIES_META = {
  th1_0_p50: {
    id: 'th1_0_p50',
    suite: 'th1_0',
    threshold: 50,
    color: '#475569',
    shape: 'ring',
    dash: '2 3',
    label: { en: '50% · TH 1.0 (pre-2023 anchors)', de: '50 % · TH 1.0 (Anker vor 2023)' }
  },
  th1_0_p80: {
    id: 'th1_0_p80',
    suite: 'th1_0',
    threshold: 80,
    color: '#92400e',
    shape: 'hollowDiamond',
    dash: '2 3',
    label: { en: '80% · TH 1.0 (pre-2023 anchors)', de: '80 % · TH 1.0 (Anker vor 2023)' }
  },
  th1_1_p50: {
    id: 'th1_1_p50',
    suite: 'th1_1',
    threshold: 50,
    color: '#1e3a8a',
    shape: 'circle',
    dash: '',
    label: { en: '50% · TH 1.1 (unified suite)', de: '50 % · TH 1.1 (einheitliche Suite)' }
  },
  th1_1_p80: {
    id: 'th1_1_p80',
    suite: 'th1_1',
    threshold: 80,
    color: '#8a4b00',
    shape: 'diamond',
    dash: '4 3',
    label: { en: '80% · TH 1.1 (unified suite)', de: '80 % · TH 1.1 (einheitliche Suite)' }
  },
  q4_pooled_p50: {
    id: 'q4_pooled_p50',
    suite: 'q4_pooled',
    threshold: 50,
    color: '#0369a1',
    shape: 'square',
    dash: '3 3',
    label: { en: '50% · Q4 Combined (TH1.1+TH2)', de: '50 % · Q4 Kombiniert (TH1.1+TH2)' }
  },
  q4_th2_verifiable_p50: {
    id: 'q4_th2_verifiable_p50',
    suite: 'q4_th2_verifiable',
    threshold: 50,
    color: '#0f6e65',
    shape: 'triangle',
    dash: '6 3',
    label: { en: '50% · Q4 TH2 (Verifiable)', de: '50 % · Q4 TH2 (Verifizierbar)' }
  },
  q4_th2_verifiable_p80: {
    id: 'q4_th2_verifiable_p80',
    suite: 'q4_th2_verifiable',
    threshold: 80,
    color: '#b45309',
    shape: 'hollowTriangle',
    dash: '2 2',
    label: { en: '80% · Q4 TH2 (Verifiable)', de: '80 % · Q4 TH2 (Verifizierbar)' }
  }
};

const Y_TICKS_CATALOG = [
  { minutes: 1 / 60, en: '1 s', de: '1 Sek.' },
  { minutes: 0.25, en: '15 s', de: '15 Sek.' },
  { minutes: 1, en: '1 min', de: '1 Min.' },
  { minutes: 5, en: '5 min', de: '5 Min.' },
  { minutes: 15, en: '15 min', de: '15 Min.' },
  { minutes: 60, en: '1 h', de: '1 Std.' },
  { minutes: 240, en: '4 h', de: '4 Std.' },
  { minutes: 960, en: '16 h', de: '16 Std.' },
  { minutes: 2400, en: '40 h', de: '40 Std.' },
  { minutes: 10080, en: '1 wk', de: '1 Wo.' }
];

const COPY = {
  en: {
    kicker: 'Autonomous Workflows · Software context',
    title: 'Autonomous Task Horizon',
    scopeBadge: 'General AI / software-oriented benchmark — not clinical validation',
    description:
      'Length of software and ML tasks (measured by how long human experts take) that AI agents finish at 50% or 80% success. Human reference time is not AI execution time. No comparable clinical time-horizon benchmark exists yet.',
    thresholdLabel: 'Success rate',
    thresholdBoth: '50% & 80%',
    threshold50: '50%',
    threshold80: '80%',
    suiteLabel: 'Suite',
    suiteAll: 'All METR suites',
    suiteTh11: 'TH 1.1',
    suiteQ4: 'Q4 2026 (TH2 / Pooled)',
    trendLabel: 'Dashed fit',
    zoomExpand: 'Expand Autonomous Task Horizon chart',
    zoomExit: 'Exit full view',
    download: 'Download PNG',
    rangeLabel: 'Time range',
    rangeAll: 'All time',
    range5y: '5Y',
    range2y: '2Y',
    range1y: '1Y',
    range6m: '6M',
    takeaway: 'Human-equivalent duration at 50% vs 80% success (log scale). General AI / software only — not clinical reliability.',
    missing80Note: 'Q4 Combined (TH1.1 + TH2) has no published 80% time horizon (not interpolated); bottom pins mark reported 50% models whose 80% curve is omitted by METR, while TH2 Verifiable reports 80% separately.',
    missing80BothNote: 'Q4 Combined (TH1.1 + TH2) squares show 50% only — METR omitted an 80% curve for the pooled suite (not interpolated); switch to 80% or inspect TH2 Verifiable triangles for 80% data.',
    saturationLimit: '>16 h: TH 1.1 saturation zone',
    zoomedAxisNote: 'Zoomed Y-scale',
    ciArrowNote: 'Vertical bars show 95% bootstrap CI (↑ clipped above chart ceiling).',
    missingPinTitle: '80% n/a on pooled suite',
    contextGapTitle: 'Clinical benchmark gap',
    contextGapBody: 'MedAgentBench and HealthAgentBench v1/v2 report task success rates (%) on clinical workflows; no clinical human-duration horizon benchmark exists yet. On GUI computer use, METR measured horizons 40–100× shorter than coding.',
    contextReliabilityTitle: '50% ≠ 100% reliability',
    contextReliabilityBody: 'Long 50% horizons do not imply 100% safety on shorter steps: on TH 1.1, Claude Opus 4.6 drops from 12.0 h (50%) to 1.2 h (80%); on TH2 Verifiable, GPT-6 Astra drops from 27.1 h (50%) to 5.4 h (80%).',
    contextTimeTitle: 'Human vs AI time & gaming',
    contextTimeBody: 'Y-axis = expert human baseline duration, not AI runtime (not reported in METR horizon tables; runs are bounded/variable). METR also documents specification gaming risks (e.g. GPT-5.6 Sol, Jun 2026).',
    aeciSummary: 'Scenario model: Anthropic AECI extrapolation (WP 2026-04) — collapsed by default',
    aeciDisclaimer: 'Economic scenario formula H(A) = 1 week × 2^((A − 186)/5) at fixed 50% success — theoretical extrapolation from Jones et al. (10 Dec 2026), not an empirical benchmark measurement. No 80% / 95% / 99% probabilities are invented.',
    aeciSliderLabel: 'AECI capability level (186 – 300)',
    aeciDurationType: 'Human-equivalent task duration, not AI runtime · Fixed 50% success threshold',
    aeciPreset186: 'AECI 186 (Frontier)',
    aeciPreset254: 'AECI 254 (Steady 2026 pace, end 2028)',
    aeciPreset300: 'AECI 300 (Threshold)',
    aeciCaseNote: 'WP 2026-04 (p. 5 Fig. 2): 69% of 216 tested parameter combinations reach AECI 300 by end of 2028 (44% of 108 constant elasticity; 94% of 108 rising elasticity) — these are model parameter proportions, not calibrated probabilities. Weak-link bottlenecks in physical trials and regulatory approval can still slow medical translation (pp. 32–33 §8).',
    tableSummary: 'Benchmark data table',
    tableCaption: 'METR autonomous task horizons by benchmark protocol (human-equivalent completion duration, not AI runtime)',
    colDate: 'Release',
    colModel: 'Model',
    colSuite: 'Protocol',
    colP50: '50% Horizon (95% CI)',
    colP80: '80% Horizon (95% CI)',
    colAiTime: 'AI execution time',
    colSource: 'Source',
    aiTimeMissing: 'Not reported (varies)',
    notReported: 'Not reported',
    horizonAxisTitle: 'Human task duration (log)',
    trendLabelPrefix: 'Dashed fit',
    doublingUnitDays: 'd',
    doublingUnitMonths: 'mo',
    sourcesHeading: 'Sources & locators for Autonomous Task Horizon',
    headlineBadgeTitle: 'Q4 2026 Pooled TH1.1+TH2 (GPT-6 Astra, 50% success)',
    emptyRange: 'No measurements match the active filter and cutoff.'
  },
  de: {
    kicker: 'Autonome Workflows · Software-Kontext',
    title: 'Autonomer Aufgaben-Zeithorizont',
    scopeBadge: 'Allgemeiner KI-/Software-Benchmark — keine klinische Validierung',
    description:
      'Länge von Software- und ML-Aufgaben (gemessen an menschlicher Expertenzeit), die KI-Agenten mit 50 % oder 80 % Erfolg lösen. Menschliche Referenzdauer ist keine KI-Laufzeit. Für die Medizin existiert bisher kein vergleichbarer Zeithorizont-Benchmark.',
    thresholdLabel: 'Erfolgsquote',
    thresholdBoth: '50 % & 80 %',
    threshold50: '50 %',
    threshold80: '80 %',
    suiteLabel: 'Suite',
    suiteAll: 'Alle METR-Suites',
    suiteTh11: 'TH 1.1',
    suiteQ4: 'Q4 2026 (TH2 / Komb.)',
    trendLabel: 'Trend gestrichelt',
    zoomExpand: 'Diagramm Autonomer Aufgaben-Zeithorizont vergrößern',
    zoomExit: 'Vollansicht schließen',
    download: 'PNG herunterladen',
    rangeLabel: 'Zeitfenster',
    rangeAll: 'Gesamt',
    range5y: '5J',
    range2y: '2J',
    range1y: '1J',
    range6m: '6M',
    takeaway: 'Menschliche Vergleichsdauer bei 50 % vs. 80 % Erfolg (Log-Skala). Nur Software/Allgemein-KI — keine klinische Validierung.',
    missing80Note: 'Für die kombinierte Suite Q4 (TH1.1 + TH2) gibt es keinen publizierten 80-%-Horizont (nicht interpoliert). Untere Markierungen zeigen 50-%-Modelle ohne ausgewiesenen 80-%-Wert; TH2 Verifizierbar berichtet 80 % separat.',
    missing80BothNote: 'Q4 Kombiniert (TH1.1 + TH2, Quadrate) weist nur 50-%-Werte aus — METR hat für diese Gesamtkurve keinen 80-%-Horizont veröffentlicht (nicht interpoliert); 80-%-Werte siehe TH2 Verifizierbar (Dreiecke).',
    saturationLimit: '>16 Std.: TH-1.1-Sättigungszone',
    zoomedAxisNote: 'Gezoomte Log-Skala',
    ciArrowNote: 'Vertikale Balken zeigen 95-%-Bootstrap-KI (↑ oberhalb Skalenlimit abgeschnitten).',
    missingPinTitle: '80 % bei Kombisatz k. A.',
    contextGapTitle: 'Lücke in der Medizin',
    contextGapBody: 'MedAgentBench und HealthAgentBench v1/v2 messen Erfolgsquoten (%) auf klinischen Workflows, noch keine menschlichen Zeithorizonte. Bei grafischer UI-Bedienung maß METR 40–100× kürzere Horizonte als im Code.',
    contextReliabilityTitle: '50 % ≠ 100 % Zuverlässigkeit',
    contextReliabilityBody: '50-%-Erfolg bei langen Aufgaben bedeutet keine 100-%-Sicherheit bei kurzen: Auf TH 1.1 sinkt Claude Opus 4.6 von 12,0 Std. (50 %) auf 1,2 Std. (80 %); auf TH2 Verifizierbar GPT-6 Astra von 27,1 Std. (50 %) auf 5,4 Std. (80 %).',
    contextTimeTitle: 'Mensch- vs. KI-Zeit & Gaming',
    contextTimeBody: 'Y-Achse = menschliche Vergleichszeit, keine KI-Laufzeit (in METR-Tabellen nicht standardisiert ausgewiesen). METR dokumentiert zudem Reward-Hacking-Risiken (z. B. GPT-5.6 Sol, Juni 2026).',
    aeciSummary: 'Szenario-Modell: Anthropic-AECI-Extrapolation (WP 2026-04) — standardmäßig eingeklappt',
    aeciDisclaimer: 'Ökonomische Modellformel H(A) = 1 Woche × 2^((A − 186)/5) bei festen 50 % Erfolg — theoretische Extrapolation nach Jones et al. (10. Dez. 2026), keine empirische Messung. Keine erfundenen 80/95/99-%-Wahrscheinlichkeiten.',
    aeciSliderLabel: 'AECI-Fähigkeitswert (186 – 300)',
    aeciDurationType: 'Menschliche Vergleichsdauer, keine KI-Laufzeit · Feste 50-%-Erfolgsschwelle',
    aeciPreset186: 'AECI 186 (Frontier)',
    aeciPreset254: 'AECI 254 (Tempo 2026, Ende 2028)',
    aeciPreset300: 'AECI 300 (Schwellenwert)',
    aeciCaseNote: 'WP 2026-04 (S. 5 Abb. 2): 69 % von 216 getesteten Parameterfällen erreichen AECI 300 bis Ende 2028 (44 % bei konstanter, 94 % bei steigender Compute-Elastizität) — Parameteranteile, keine kalibrierten Wahrscheinlichkeiten. Engpässe bei realen Studien und Zulassung bremsen den medizinischen Fortschritt zusätzlich (S. 32–33 §8).',
    tableSummary: 'Datentabelle',
    tableCaption: 'METR-Aufgaben-Zeithorizonte nach Testverfahren (menschliche Vergleichsdauer, keine KI-Laufzeit)',
    colDate: 'Datum',
    colModel: 'Modell',
    colSuite: 'Verfahren',
    colP50: '50 %-Horizont (95 %-KI)',
    colP80: '80 %-Horizont (95 %-KI)',
    colAiTime: 'KI-Ausführungszeit',
    colSource: 'Quelle',
    aiTimeMissing: 'Nicht ausgewiesen (variiert)',
    notReported: 'Nicht ausgewiesen',
    horizonAxisTitle: 'Menschliche Dauer (Log)',
    trendLabelPrefix: 'Fit gestrichelt',
    doublingUnitDays: 'T.',
    doublingUnitMonths: 'Mon.',
    sourcesHeading: 'Quellen & Fundstellen zum Aufgaben-Zeithorizont',
    headlineBadgeTitle: 'Q4 2026 Kombiniert TH1.1+TH2 (GPT-6 Astra, 50 % Erfolg)',
    emptyRange: 'Keine Messwerte im gewählten Filter oder Stichtag.'
  }
};

function fmtNum(val, decimals, lang) {
  const fixed = Number(val).toFixed(decimals);
  return lang === 'de' ? fixed.replace('.', ',') : fixed;
}

function fmtInt(val, lang) {
  return new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-GB').format(Math.round(val));
}

function parseIsoUtc(dateStr) {
  return Date.parse(dateStr + 'T00:00:00Z');
}

function shiftDays(dateStr, deltaDays) {
  const d = new Date(parseIsoUtc(dateStr) + deltaDays * MS_DAY);
  return d.toISOString().slice(0, 10);
}

/** Format human-equivalent minutes cleanly into seconds, minutes, hours, days, weeks or years. */
export function formatHorizonDuration(minutes, lang = getLanguage()) {
  if (minutes == null || !Number.isFinite(minutes)) return COPY[lang]?.notReported || COPY.en.notReported;
  const de = lang === 'de';
  if (minutes < 1) {
    const secs = minutes * 60;
    return fmtNum(secs, secs < 10 ? 1 : 0, lang) + (de ? ' Sek.' : ' s');
  }
  if (minutes < 60) {
    return fmtNum(minutes, minutes < 10 ? 1 : 0, lang) + (de ? ' Min.' : ' min');
  }
  const hours = minutes / 60;
  if (hours < 72) {
    return fmtNum(hours, hours < 10 ? 1 : (hours < 100 ? 1 : 0), lang) + (de ? ' Std.' : ' h');
  }
  const weeks = hours / 168;
  if (weeks < 52) {
    return fmtNum(weeks, weeks < 10 ? 1 : 0, lang) + (de ? ' Wo.' : ' wk');
  }
  const years = (weeks * 7) / 365.25;
  if (years >= 1000) {
    return '~' + fmtInt(years, lang) + (de ? ' J.' : ' yr');
  }
  return fmtNum(years, years < 10 ? 1 : 0, lang) + (de ? ' J.' : ' yr');
}

export function formatIsoDate(dateStr, lang = getLanguage()) {
  if (!dateStr) return '';
  return new Intl.DateTimeFormat(lang === 'de' ? 'de-DE' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(dateStr + 'T00:00:00Z'));
}

/** Deterministic formula H(A) = 1 week * 2^((A - 186) / 5) from Anthropic WP 2026-04 p. 6 fn. 3. */
export function computeAeciHorizon(aeciValue) {
  const clamped = Math.max(186, Math.min(300, Math.round(Number(aeciValue) || 186)));
  const weeks = Math.pow(2, (clamped - 186) / 5);
  const hours = weeks * 168;
  const years = (weeks * 7) / 365.25;
  const yearsRoundedThousand = Math.round(years / 1000) * 1000;
  return {
    aeci: clamped,
    weeks,
    hours,
    years,
    yearsRoundedThousand,
    fixedSuccessPct: 50,
    isExtreme: years > 100000
  };
}

export function renderAeciReadoutHtml(aeciValue, lang = getLanguage()) {
  const de = lang === 'de';
  const res = computeAeciHorizon(aeciValue);
  let headline;
  let subline;
  if (res.aeci === 186) {
    headline = de ? 'AECI 186: ~1 Woche' : 'AECI 186: ~1 week';
    subline = de
      ? 'Ausgangsniveau Dez. 2026 (~168 Kalenderstunden bzw. ~1 Arbeitswoche à 40 Std. auf METR Q4).'
      : 'Dec 2026 frontier anchor (~168 calendar hours; compares to GPT-6 Astra ~40 h workweek on METR Q4).';
  } else if (res.aeci === 300) {
    headline = de
      ? 'AECI 300: >100.000 Jahre (theoretische Extrapolation)'
      : 'AECI 300: >100,000 years (theoretical extrapolation)';
    subline = de
      ? 'Formelwert ~140.000 Jahre (~7,3 Mio. Wochen) — laut WP 2026-04 Fn. 3 „so weit außerhalb aktueller Benchmarks, dass er fast bedeutungslos ist“.'
      : 'Formula output ~140,000 years (~7.3M weeks) — WP 2026-04 Fn. 3 notes this is “so far outside the range of current benchmarks as to be almost meaningless”.';
  } else if (res.isExtreme) {
    headline = `AECI ${res.aeci}: >100${de ? '.' : ','}000 ${de ? 'Jahre' : 'years'} (~${fmtInt(res.yearsRoundedThousand, lang)} ${de ? 'J.' : 'yr'})`;
    subline = de
      ? `Theoretische Extrapolation (~${fmtInt(res.weeks, lang)} Wochen) bei 2^((${res.aeci}−186)/5).`
      : `Theoretical extrapolation (~${fmtInt(res.weeks, lang)} weeks) under 2^((${res.aeci}−186)/5).`;
  } else if (res.years >= 1) {
    headline = `AECI ${res.aeci}: ~${fmtNum(res.years, res.years < 10 ? 1 : 0, lang)} ${de ? 'Jahre' : 'years'} (${de ? 'theoretische Extrapolation' : 'extrapolative'})`;
    subline = de
      ? `Entspricht ~${fmtInt(res.weeks, lang)} Wochen bzw. 2^(${fmtNum((res.aeci - 186) / 5, 1, lang)}) × Ausgangswert.`
      : `Equals ~${fmtInt(res.weeks, lang)} weeks (2^(${fmtNum((res.aeci - 186) / 5, 1, lang)}) × baseline week).`;
  } else {
    headline = `AECI ${res.aeci}: ~${fmtNum(res.weeks, 1, lang)} ${de ? 'Wochen' : 'weeks'}`;
    subline = de
      ? `Entspricht ~${fmtInt(res.hours, lang)} Stunden bzw. ${fmtNum(Math.pow(2, (res.aeci - 186) / 5), 2, lang)}× Ausgangswert.`
      : `Equals ~${fmtInt(res.hours, lang)} hours (${fmtNum(Math.pow(2, (res.aeci - 186) / 5), 2, lang)}× baseline week).`;
  }
  const c = COPY[lang] || COPY.en;
  return (
    `<div class="aeci-readout-main"><strong>${e(headline)}</strong>` +
    `<p class="aeci-readout-sub">${e(subline)}</p>` +
    `<p class="aeci-readout-guard">${e(c.aeciDurationType)}</p></div>`
  );
}

function suiteVisible(recordSuite, suiteFilter) {
  if (suiteFilter === 'th11') return recordSuite === 'th1_1' || recordSuite === 'th1_0';
  if (suiteFilter === 'q4') return recordSuite === 'q4_pooled' || recordSuite === 'q4_th2_verifiable';
  return true;
}

function fitLogLinearTrend(points, valueKey, projectionDays = 120) {
  const valid = points
    .filter(p => p.isFrontier && Number.isFinite(p[valueKey]) && p[valueKey] > 0)
    .sort((a, b) => a.releaseDate.localeCompare(b.releaseDate));
  if (valid.length < 3) return null;
  const t0 = parseIsoUtc(valid[0].releaseDate);
  const xs = valid.map(p => (parseIsoUtc(p.releaseDate) - t0) / MS_DAY);
  const ys = valid.map(p => Math.log2(p[valueKey]));
  const n = xs.length;
  const meanX = xs.reduce((a, b) => a + b, 0) / n;
  const meanY = ys.reduce((a, b) => a + b, 0) / n;
  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - meanX;
    num += dx * (ys[i] - meanY);
    den += dx * dx;
  }
  if (!den || num <= 0) return null;
  const slope = num / den;
  const intercept = meanY - slope * meanX;
  const lastDate = valid[valid.length - 1].releaseDate;
  const lastX = xs[xs.length - 1];
  const projDate = shiftDays(lastDate, projectionDays);
  const projX = lastX + projectionDays;
  return {
    doublingDays: 1 / slope,
    fromDate: valid[0].releaseDate,
    toDate: lastDate,
    projDate,
    fromMinutes: Math.pow(2, intercept),
    toMinutes: Math.pow(2, intercept + slope * lastX),
    projMinutes: Math.pow(2, intercept + slope * projX)
  };
}

export function buildHorizonPlotData(cutoff, { threshold = 'both', suite = 'all', range = 'all', showTrend = false, lang = getLanguage() } = {}) {
  const scoped = taskHorizons.records.filter(r => r.releaseDate <= cutoff && suiteVisible(r.suite, suite));
  const maxDate = cutoff;
  const earliestInScope = scoped.length ? scoped[0].releaseDate : cutoff;
  let startDate = earliestInScope;
  if (range !== 'all' && RANGE_DAYS[range]) {
    const windowStart = shiftDays(cutoff, -RANGE_DAYS[range]);
    if (windowStart > startDate) startDate = windowStart;
  }
  const endDate = showTrend ? shiftDays(cutoff, 95) : maxDate;

  const visibleRecords = scoped.filter(r => r.releaseDate >= startDate && r.releaseDate <= maxDate);
  const series = [];
  const missing80Records = [];

  const include50 = threshold === 'both' || threshold === '50';
  const include80 = threshold === 'both' || threshold === '80';

  function pushSeries(seriesKey, suiteId, pct, field, lowField, highField, useAllForTrend) {
    const pts = visibleRecords
      .filter(r => r.suite === suiteId && Number.isFinite(r[field]))
      .map(r => ({
        pointKey: `${r.id}:p${pct}`,
        recordId: r.id,
        model: r.model,
        releaseDate: r.releaseDate,
        suite: r.suite,
        threshold: pct,
        isFrontier: r.isFrontier,
        minutes: r[field],
        ciLow: r[lowField],
        ciHigh: r[highField],
        saturationWarning: pct === 50 && r.saturationWarning
      }));
    if (!pts.length) return;
    let trend = null;
    if (showTrend && useAllForTrend) {
      const fullPts = scoped
        .filter(r => r.suite === suiteId && Number.isFinite(r[field]))
        .map(r => ({ releaseDate: r.releaseDate, isFrontier: r.isFrontier, minutes: r[field] }));
      trend = fitLogLinearTrend(fullPts, 'minutes', 95);
    }
    series.push({ ...SERIES_META[seriesKey], points: pts, trend });
  }

  if (include50) {
    pushSeries('th1_0_p50', 'th1_0', 50, 'p50HorizonMinutes', 'p50CiLowMinutes', 'p50CiHighMinutes', false);
    pushSeries('th1_1_p50', 'th1_1', 50, 'p50HorizonMinutes', 'p50CiLowMinutes', 'p50CiHighMinutes', true);
    pushSeries('q4_pooled_p50', 'q4_pooled', 50, 'p50HorizonMinutes', 'p50CiLowMinutes', 'p50CiHighMinutes', suite !== 'th11');
    if (suite === 'q4') {
      pushSeries('q4_th2_verifiable_p50', 'q4_th2_verifiable', 50, 'p50HorizonMinutes', 'p50CiLowMinutes', 'p50CiHighMinutes', false);
    }
  }
  if (include80) {
    pushSeries('th1_0_p80', 'th1_0', 80, 'p80HorizonMinutes', 'p80CiLowMinutes', 'p80CiHighMinutes', false);
    pushSeries('th1_1_p80', 'th1_1', 80, 'p80HorizonMinutes', 'p80CiLowMinutes', 'p80CiHighMinutes', true);
    pushSeries('q4_th2_verifiable_p80', 'q4_th2_verifiable', 80, 'p80HorizonMinutes', 'p80CiLowMinutes', 'p80CiHighMinutes', false);

    // Explicitly surface pooled Q4 records whose 80% horizon is null rather than interpolating.
    for (const r of visibleRecords) {
      if (r.suite === 'q4_pooled' && r.p80HorizonMinutes == null) {
        missing80Records.push({
          pointKey: `${r.id}:p80_missing`,
          recordId: r.id,
          model: r.model,
          releaseDate: r.releaseDate,
          suite: r.suite,
          threshold: 80
        });
      }
    }
  }

  const allYValues = [];
  for (const s of series) {
    for (const p of s.points) {
      allYValues.push(p.minutes);
      if (Number.isFinite(p.ciLow) && p.ciLow > 0) allYValues.push(Math.max(p.ciLow, p.minutes * 0.25));
    }
    if (s.trend) {
      allYValues.push(Math.min(10080, s.trend.projMinutes));
    }
  }

  const minRaw = allYValues.length ? Math.min(...allYValues) : 0.01;
  const maxRaw = allYValues.length ? Math.max(...allYValues) : 2400;
  // Keep axis strictly grounded in realistic task times (never let extreme CI tails flatten the curve).
  const minMin = Math.min(minRaw * 0.65, threshold === '80' ? 0.008 : 0.03);
  const maxMin = Math.max(maxRaw * 1.45, 1600);
  const logMin = Math.log10(Math.max(1 / 60, minMin));
  const logMax = Math.log10(Math.min(20000, Math.max(2400, maxMin)));

  const yTicks = Y_TICKS_CATALOG.filter(
    t => Math.log10(t.minutes) >= logMin - 0.04 && Math.log10(t.minutes) <= logMax + 0.04
  ).map(t => ({ minutes: t.minutes, label: t[lang] || t.en }));

  return {
    startDate,
    maxDate,
    endDate,
    logMin,
    logMax,
    yTicks,
    series,
    missing80Records,
    visibleRecords
  };
}

function formatTrendTag(trend, lang) {
  if (!trend) return '';
  const c = COPY[lang] || COPY.en;
  if (trend.doublingDays >= 90) {
    const months = trend.doublingDays / 30.44;
    return `~${fmtNum(months, 1, lang)} ${c.doublingUnitMonths}`;
  }
  return `~${fmtInt(trend.doublingDays, lang)} ${c.doublingUnitDays}`;
}

function markerSvg(shape, cx, cy, size, color) {
  if (shape === 'circle') {
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${size}" fill="${color}" stroke="#ffffff" stroke-width="1.3"/>`;
  }
  if (shape === 'ring') {
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${size}" fill="#ffffff" stroke="${color}" stroke-width="1.8"/>`;
  }
  if (shape === 'diamond' || shape === 'hollowDiamond') {
    const r = size + 0.8;
    const fill = shape === 'diamond' ? color : '#ffffff';
    const sw = shape === 'diamond' ? '1.2' : '1.8';
    const stroke = shape === 'diamond' ? '#ffffff' : color;
    return `<path d="M${cx.toFixed(1)},${(cy - r).toFixed(1)} l${r},${r} l-${r},${r} l-${r},-${r} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  }
  if (shape === 'square') {
    const s = size * 1.65;
    const half = s / 2;
    return `<rect x="${(cx - half).toFixed(1)}" y="${(cy - half).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" rx="1" fill="${color}" stroke="#ffffff" stroke-width="1.2"/>`;
  }
  // triangle / hollowTriangle
  const h = size + 1.1;
  const fill = shape === 'triangle' ? color : '#ffffff';
  const stroke = shape === 'triangle' ? '#ffffff' : color;
  const sw = shape === 'triangle' ? '1.2' : '1.7';
  return `<path d="M${cx.toFixed(1)},${(cy - h).toFixed(1)} L${(cx + h).toFixed(1)},${(cy + h * 0.85).toFixed(1)} L${(cx - h).toFixed(1)},${(cy + h * 0.85).toFixed(1)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
}

export function renderTaskHorizonChartSvg(cutoff, options = {}) {
  const lang = options.lang || getLanguage();
  const c = COPY[lang] || COPY.en;
  const plot = buildHorizonPlotData(cutoff, options);
  // Compact 540px viewBox boosts mobile label legibility and keeps clustered touch targets >=44px.
  const W = 540;
  const H = 248;
  const L = 58;
  const R = 482;
  const T = 26;
  const B = 204;

  const tStart = parseIsoUtc(plot.startDate);
  const tEnd = Math.max(tStart + 30 * MS_DAY, parseIsoUtc(plot.endDate));
  const xPos = dateStr => {
    const t = parseIsoUtc(dateStr);
    return L + ((t - tStart) / (tEnd - tStart)) * (R - L);
  };
  const yPos = minutes => {
    const l = Math.log10(Math.max(1 / 60, minutes));
    const ratio = (l - plot.logMin) / (plot.logMax - plot.logMin || 1);
    return B - Math.max(0, Math.min(1, ratio)) * (B - T);
  };

  // X ticks: yearly if span > 20 months, else half-year/quarter steps
  const spanDays = (tEnd - tStart) / MS_DAY;
  const xTicks = [];
  const startYr = Number(plot.startDate.slice(0, 4));
  const endYr = Number(plot.endDate.slice(0, 4));
  if (spanDays > 600) {
    for (let yr = startYr; yr <= endYr; yr++) {
      const iso = `${yr}-01-01`;
      if (iso >= plot.startDate && iso <= plot.endDate) {
        xTicks.push({ x: xPos(iso), label: String(yr) });
      }
    }
  } else {
    const monthNames = lang === 'de'
      ? ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez']
      : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const cur = new Date(Date.UTC(startYr, Number(plot.startDate.slice(5, 7)) - 1, 1));
    const stepMonths = spanDays > 300 ? 3 : 2;
    while (cur.getTime() <= tEnd) {
      const iso = cur.toISOString().slice(0, 10);
      if (iso >= plot.startDate && iso <= plot.endDate) {
        xTicks.push({ x: xPos(iso), label: `${monthNames[cur.getUTCMonth()]} ${String(cur.getUTCFullYear()).slice(2)}` });
      }
      cur.setUTCMonth(cur.getUTCMonth() + stepMonths);
    }
  }

  // Filter overlapping X ticks near edges
  const cleanXTicks = [];
  for (const tk of xTicks) {
    if (!cleanXTicks.length || tk.x - cleanXTicks[cleanXTicks.length - 1].x >= 52) {
      cleanXTicks.push(tk);
    }
  }

  const satY = yPos(960);
  const showSatZone = 960 >= Math.pow(10, plot.logMin) && 960 <= Math.pow(10, plot.logMax);

  const gridSvg = [
    `<rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" fill="#fffdf9" fill-opacity="0.72"/>`,
    showSatZone
      ? `<rect x="${L}" y="${T}" width="${R - L}" height="${Math.max(0, satY - T).toFixed(1)}" fill="#f3efe6" fill-opacity="0.72"/>` +
        `<line x1="${L}" x2="${R}" y1="${satY.toFixed(1)}" y2="${satY.toFixed(1)}" stroke="#b45309" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="4 3"/>` +
        `<rect x="${L + 3}" y="${Math.max(T + 1, satY - 17).toFixed(1)}" width="${Math.min(R - L - 6, c.saturationLimit.length * 6.1 + 10).toFixed(1)}" height="14" rx="3" fill="#f3efe6" fill-opacity="0.92"/>` +
        `<text x="${L + 7}" y="${Math.max(T + 11, satY - 6).toFixed(1)}" class="horizon-zone-note">${e(c.saturationLimit)}</text>`
      : '',
    ...plot.yTicks.map(t => {
      const y = yPos(t.minutes);
      return (
        `<line x1="${L}" x2="${R}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#e3e7e0" stroke-width="1"/>` +
        `<text x="${L - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="horizon-tick">${e(t.label)}</text>`
      );
    }),
    ...cleanXTicks.map(
      t =>
        `<line x1="${t.x.toFixed(1)}" x2="${t.x.toFixed(1)}" y1="${T}" y2="${B}" stroke="#eceae3" stroke-dasharray="2 3" stroke-width="1"/>` +
        `<text x="${t.x.toFixed(1)}" y="${B + 18}" text-anchor="middle" class="horizon-tick">${e(t.label)}</text>`
    )
  ].join('');

  // Frontier polylines & dashed exponential trends
  const linesSvg = [];
  const pointsSvg = [];
  const hitCandidates = [];
  const ciCeiling = Math.pow(10, plot.logMax);

  for (const s of plot.series) {
    const frontierPts = s.points.filter(p => p.isFrontier).sort((a, b) => a.releaseDate.localeCompare(b.releaseDate));
    if (frontierPts.length >= 2) {
      const d = frontierPts
        .map((p, i) => `${i === 0 ? 'M' : 'L'}${xPos(p.releaseDate).toFixed(1)},${yPos(p.minutes).toFixed(1)}`)
        .join(' ');
      const dashAttr = s.dash ? ` stroke-dasharray="${s.dash}"` : '';
      linesSvg.push(
        `<path class="horizon-frontier" data-horizon-series="${e(s.id)}" d="${d}" fill="none" stroke="${s.color}" stroke-width="${s.threshold === 50 ? 2.2 : 1.8}"${dashAttr} stroke-linecap="round" stroke-linejoin="round"/>`
      );
    }

    if (s.trend) {
      const x1 = xPos(s.trend.fromDate < plot.startDate ? plot.startDate : s.trend.fromDate);
      const y1 = yPos(s.trend.fromMinutes);
      const x2 = xPos(s.trend.toDate);
      const y2 = yPos(s.trend.toMinutes);
      const xp = xPos(s.trend.projDate);
      const yp = yPos(s.trend.projMinutes);
      linesSvg.push(
        `<path class="horizon-trend-line" d="M${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${s.color}" stroke-opacity="0.52" stroke-width="1.4" stroke-dasharray="6 4"/>` +
        `<path class="horizon-projection-line" d="M${x2.toFixed(1)},${y2.toFixed(1)} L${xp.toFixed(1)},${yp.toFixed(1)}" fill="none" stroke="${s.color}" stroke-opacity="0.72" stroke-width="1.6" stroke-dasharray="2 3"/>`
      );
    }

    // Confidence intervals & visible markers
    for (const p of s.points) {
      const cx = xPos(p.releaseDate);
      const cy = yPos(p.minutes);
      const lowY = Number.isFinite(p.ciLow) && p.ciLow > 0 ? yPos(p.ciLow) : cy;
      const clippedTop = Number.isFinite(p.ciHigh) && p.ciHigh > ciCeiling;
      const highY = Number.isFinite(p.ciHigh) ? yPos(clippedTop ? ciCeiling : p.ciHigh) : cy;
      const size = p.isFrontier ? 4.3 : 3.1;
      const aria = `${p.model} · ${formatIsoDate(p.releaseDate, lang)} · ${p.threshold}% · ${formatHorizonDuration(p.minutes, lang)} (${c.horizonAxisTitle})`;

      pointsSvg.push(
        `<g class="horizon-observation" data-horizon-series-id="${e(s.id)}" data-horizon-id="${e(p.pointKey)}">` +
        `<line class="horizon-ci" x1="${cx.toFixed(1)}" x2="${cx.toFixed(1)}" y1="${highY.toFixed(1)}" y2="${lowY.toFixed(1)}" stroke="${s.color}" stroke-opacity="0.28" stroke-width="1.5"/>` +
        (clippedTop
          ? `<text x="${cx.toFixed(1)}" y="${(highY + 9).toFixed(1)}" text-anchor="middle" class="horizon-ci-cap" fill="${s.color}">↑</text>`
          : '') +
        markerSvg(s.shape, cx, cy, size, s.color) +
        `<title>${e(aria)}</title></g>`
      );
      hitCandidates.push({
        pointKey: p.pointKey,
        model: p.model,
        cx,
        cy,
        aria,
        priority: (p.isFrontier ? 2 : 0) + (p.suite === 'q4_pooled' ? 1 : 0) + parseIsoUtc(p.releaseDate) / 1e14
      });
    }
  }

  // Floor pins appear specifically in isolated 80% mode so omitted pooled Q4 models stay discoverable.
  const showMissingFloor = options.threshold === '80' && plot.missing80Records.length > 0;
  const missingPinsSvg = showMissingFloor
    ? plot.missing80Records
        .map(m => {
          const cx = xPos(m.releaseDate);
          const cy = B - 6;
          const aria = `${m.model} · ${formatIsoDate(m.releaseDate, lang)} · 80% ${c.notReported}`;
          hitCandidates.push({
            pointKey: m.pointKey,
            model: m.model,
            cx,
            cy,
            aria,
            priority: 0.5 + parseIsoUtc(m.releaseDate) / 1e14
          });
          return (
            `<g class="horizon-missing-pin" data-horizon-id="${e(m.pointKey)}">` +
            `<line x1="${cx.toFixed(1)}" x2="${cx.toFixed(1)}" y1="${B - 14}" y2="${B}" stroke="#64748b" stroke-dasharray="2 2" stroke-width="1.2"/>` +
            `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.2" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>` +
            `<title>${e(aria)}</title></g>`
          );
        })
        .join('')
    : '';

  // Greedy clustering with min separation 39 > hit radius 38 prevents adjacent circles from intercepting taps/clicks while staying compact.
  const sortedHits = hitCandidates.slice().sort((a, b) => b.priority - a.priority);
  const clusters = [];
  for (const item of sortedHits) {
    let targetCluster = null;
    let bestDist = Infinity;
    for (const cl of clusters) {
      const dist = Math.hypot(item.cx - cl.cx, item.cy - cl.cy);
      if (dist < 39 && dist < bestDist) {
        bestDist = dist;
        targetCluster = cl;
      }
    }
    if (targetCluster) {
      targetCluster.items.push(item);
    } else {
      clusters.push({ cx: item.cx, cy: item.cy, items: [item] });
    }
  }

  const hitsSvg = clusters
    .map(cl => {
      const keys = cl.items.map(i => i.pointKey);
      const cxStr = cl.cx.toFixed(1);
      const cyStr = cl.cy.toFixed(1);
      const halo = `<circle class="horizon-focus-halo" cx="${cxStr}" cy="${cyStr}" r="11" fill="none" pointer-events="none"/>`;
      if (keys.length === 1) {
        const it = cl.items[0];
        return `<g class="horizon-hit-group">${halo}<circle class="horizon-point-hit" role="button" tabindex="0" data-horizon-point="${e(it.pointKey)}" cx="${cxStr}" cy="${cyStr}" r="38" fill="transparent" aria-label="${e(it.aria)}"><title>${e(it.aria)}</title></circle></g>`;
      }
      const names = cl.items.slice(0, 3).map(i => i.model).join(', ') + (cl.items.length > 3 ? ` (+${cl.items.length - 3})` : '');
      const label = `${cl.items.length} ${lang === 'de' ? 'Messwerte' : 'measurements'}: ${names}`;
      return `<g class="horizon-hit-group">${halo}<circle class="horizon-point-hit" role="button" tabindex="0" data-horizon-point="${e(keys[0])}" data-horizon-cluster="${e(keys.join(','))}" cx="${cxStr}" cy="${cyStr}" r="38" fill="transparent" aria-label="${e(label)}"><title>${e(label)}</title></circle></g>`;
    })
    .join('');

  const missingBarNote = showMissingFloor
    ? `<rect x="${(R - c.missingPinTitle.length * 5.8 - 10).toFixed(1)}" y="${B - 28}" width="${(c.missingPinTitle.length * 5.8 + 8).toFixed(1)}" height="13" rx="3" fill="#fffdf9" fill-opacity="0.92"/>` +
      `<text x="${R - 4}" y="${B - 18}" text-anchor="end" class="horizon-missing-label">${e(c.missingPinTitle)}</text>`
    : '';

  const emptyNote = !plot.series.length && !showMissingFloor
    ? `<text x="${(L + R) / 2}" y="${(T + B) / 2}" text-anchor="middle" class="horizon-empty-label">${e(c.emptyRange)}</text>`
    : '';

  const scaleBadge = (options.range && options.range !== 'all')
    ? `<text x="${R}" y="16" text-anchor="end" class="horizon-scale-note">${e(c.zoomedAxisNote)}</text>`
    : '';

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" class="horizon-chart-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="${e(c.title)}">` +
    `<defs><clipPath id="horizon-plot-clip"><rect x="${L - 6}" y="${T - 4}" width="${R - L + 12}" height="${B - T + 8}"/></clipPath></defs>` +
    `<text x="${L}" y="16" class="horizon-axis-title">${e(c.horizonAxisTitle)}</text>` +
    scaleBadge +
    gridSvg +
    `<g clip-path="url(#horizon-plot-clip)">${linesSvg.join('')}${pointsSvg.join('')}${missingPinsSvg}</g>` +
    hitsSvg +
    missingBarNote +
    emptyNote +
    `</svg>`
  );
}

/** Build an EditorialCard-compatible detail view for hover previews and tap/keyboard modal dialogs. */
export function horizonCard(pointKey, lang = getLanguage()) {
  const [recordId, mode = 'p50'] = String(pointKey || '').split(':');
  const record = taskHorizons.records.find(r => r.id === recordId);
  if (!record) return null;
  const de = lang === 'de';
  const suiteMeta = taskHorizons.suites[record.suite];
  const src = taskHorizons.sources[record.sourceId];
  const primaryThreshold = mode === 'p80' || mode === 'p80_missing' ? 80 : 50;

  let headline;
  let explanation;

  if (mode === 'p80_missing' || (primaryThreshold === 80 && record.p80HorizonMinutes == null)) {
    headline = de
      ? `80 %-Zeithorizont: Nicht ausgewiesen (50 %: ${formatHorizonDuration(record.p50HorizonMinutes, lang)})`
      : `80% time horizon: Not reported (50% is ${formatHorizonDuration(record.p50HorizonMinutes, lang)})`;
    explanation = record.p80MissingReason?.[lang] || (de
      ? 'Dieser Datensatz berichtet nur die 50-%-Schwelle; es erfolgt keine Interpolation.'
      : 'Only 50% threshold reported for this suite; no 80% value is interpolated.');
  } else if (primaryThreshold === 80) {
    headline = de
      ? `80 %-Erfolg: ${formatHorizonDuration(record.p80HorizonMinutes, lang)} (95 %-KI ${formatHorizonDuration(record.p80CiLowMinutes, lang)}–${formatHorizonDuration(record.p80CiHighMinutes, lang)})`
      : `80% success: ${formatHorizonDuration(record.p80HorizonMinutes, lang)} (95% CI ${formatHorizonDuration(record.p80CiLowMinutes, lang)}–${formatHorizonDuration(record.p80CiHighMinutes, lang)})`;
    explanation = de
      ? `Menschliche Vergleichszeit (keine KI-Laufzeit). Zum Vergleich 50 %-Horizont desselben Modells: ${formatHorizonDuration(record.p50HorizonMinutes, lang)} (95 %-KI ${formatHorizonDuration(record.p50CiLowMinutes, lang)}–${formatHorizonDuration(record.p50CiHighMinutes, lang)}).`
      : `Human expert reference duration (not AI execution time). For comparison, 50% success horizon on the same suite: ${formatHorizonDuration(record.p50HorizonMinutes, lang)} (95% CI ${formatHorizonDuration(record.p50CiLowMinutes, lang)}–${formatHorizonDuration(record.p50CiHighMinutes, lang)}).`;
  } else {
    const p80Text = record.p80HorizonMinutes != null
      ? (de
        ? `Bei 80 %-Erfolg sinkt der Horizont auf ${formatHorizonDuration(record.p80HorizonMinutes, lang)}.`
        : `At 80% success reliability, horizon narrows to ${formatHorizonDuration(record.p80HorizonMinutes, lang)}.`)
      : (de
        ? '80 %-Wert für diese Gesamtkurve nicht separat berichtet.'
        : '80% threshold not published for pooled curve.');
    headline = de
      ? `50 %-Erfolg: ${formatHorizonDuration(record.p50HorizonMinutes, lang)} (95 %-KI ${formatHorizonDuration(record.p50CiLowMinutes, lang)}–${formatHorizonDuration(record.p50CiHighMinutes, lang)})`
      : `50% success: ${formatHorizonDuration(record.p50HorizonMinutes, lang)} (95% CI ${formatHorizonDuration(record.p50CiLowMinutes, lang)}–${formatHorizonDuration(record.p50CiHighMinutes, lang)})`;
    explanation =
      (de ? 'Menschliche Vergleichszeit (keine KI-Laufzeit). ' : 'Human expert reference duration (not AI execution time). ') +
      p80Text;
  }

  const aiRuntimeText = de
    ? 'KI-Ausführungszeit: Nicht ausgewiesen (hängt von Setup, Tokenbudget & Timeout ab).'
    : 'AI execution time: Not reported (varies by agent compute budget & timeout).';
  const estTypeText = de
    ? 'Schätztyp: Benchmark-basierte logistische Anpassung (IRT/Bootstrap).'
    : 'Estimate type: Empirical logistic benchmark fit (hierarchical bootstrap 95% CI).';
  const setup = [
    de ? 'Bereich: Allgemeine KI / Software & ML (keine klinische Validierung).' : 'Domain: General AI / Software & ML engineering (not clinical validation).',
    `${suiteMeta.label[lang] || suiteMeta.label.en}.`,
    `${de ? 'Modell-Release' : 'Release date proxy'}: ${formatIsoDate(record.releaseDate, lang)}.`,
    `${de ? 'Agenten-Scaffold' : 'Agent scaffold'}: ${record.scaffold}.`,
    estTypeText,
    aiRuntimeText
  ].join(' ');

  const limitationsParts = [
    record.specialCaveat?.[lang] || record.specialCaveat?.en || '',
    de
      ? '50 % Erfolg bei langen Software-Aufgaben bedeutet keine 100-%-Zuverlässigkeit bei kurzen Schritten.'
      : '50% success on long tasks does not imply 100% reliability on shorter steps.'
  ].filter(Boolean);

  return {
    id: pointKey,
    noShare: true,
    title: record.model,
    badge: { kind: 'benchmark_suite', year: record.releaseDate.slice(0, 4) },
    tags: [
      de ? 'Allgemeine KI · Software (nicht klinisch)' : 'General AI · Software only (non-clinical)',
      suiteMeta.shortLabel[lang] || suiteMeta.shortLabel.en
    ],
    finding: { headline, explanation },
    setup,
    limitations: limitationsParts.join(' '),
    validation: {
      status: 'confirmed',
      comparability: 'different_protocol'
    },
    sources: src
      ? [
          {
            title: src.title,
            url: src.url,
            locator: record.locator
          },
          ...(src.secondaryUrl
            ? [{ title: de ? 'Ergänzende Primärdatei / Detail' : 'Companion primary artifact', url: src.secondaryUrl }]
            : [])
        ]
      : []
  };
}

export function renderTaskHorizonSection(cutoff, options = {}) {
  const lang = options.lang || getLanguage();
  const c = COPY[lang] || COPY.en;
  const threshold = options.threshold || 'both';
  const suite = options.suite || 'all';
  const range = options.range || 'all';
  const showTrend = Boolean(options.showTrend);
  const aeci = Number.isFinite(Number(options.aeci)) ? Number(options.aeci) : 186;
  const zoomed = Boolean(options.zoomed);
  const aeciOpen = Boolean(options.aeciOpen);
  const tableOpen = Boolean(options.tableOpen);

  const visibleRecords = taskHorizons.records
    .filter(r => r.releaseDate <= cutoff && suiteVisible(r.suite, suite))
    .slice()
    .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate) || a.suite.localeCompare(b.suite));

  // Headline number respects cutoff cleanly (Q4 Pooled GPT-6 Astra 40.3h -> TH1.1 Mythos/Opus 4.6)
  const q4LatestFrontier = visibleRecords.find(r => r.suite === 'q4_pooled' && r.isFrontier);
  const th11LatestFrontier = visibleRecords.find(r => r.suite === 'th1_1' && r.isFrontier);
  const headlineRecord = q4LatestFrontier || th11LatestFrontier || visibleRecords[0];
  let headlineHtml = '';
  if (headlineRecord) {
    const val = threshold === '80' && headlineRecord.p80HorizonMinutes != null
      ? formatHorizonDuration(headlineRecord.p80HorizonMinutes, lang)
      : (threshold === '80' && th11LatestFrontier?.p80HorizonMinutes != null
        ? formatHorizonDuration(th11LatestFrontier.p80HorizonMinutes, lang)
        : formatHorizonDuration(headlineRecord.p50HorizonMinutes, lang));
    const badgeTag = threshold === '80' ? c.threshold80 : c.threshold50;
    const srcUrl = taskHorizons.sources[headlineRecord.sourceId]?.url || '#';
    headlineHtml =
      `<a class="track-headline-result horizon-headline" href="${e(srcUrl)}" target="_blank" rel="noopener noreferrer" title="${e(c.headlineBadgeTitle)}">${e(badgeTag + ' · ' + val)}</a>`;
  }

  const plot = buildHorizonPlotData(cutoff, { threshold, suite, range, showTrend, lang });
  const legendHtml = plot.series
    .map(s => {
      const trendSuffix = s.trend ? ` (${c.trendLabelPrefix}: ${formatTrendTag(s.trend, lang)})` : '';
      const swatch = `<svg class="horizon-legend-svg" viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">${markerSvg(s.shape, 7, 7, 4.2, s.color)}</svg>`;
      return `<span class="horizon-legend-item">${swatch}${e((s.label[lang] || s.label.en) + trendSuffix)}</span>`;
    })
    .join('');

  const missingText = threshold === 'both' ? c.missing80BothNote : c.missing80Note;
  const missingBanner = plot.missing80Records.length
    ? `<p class="horizon-missing-banner" role="note">${e(missingText)}</p>`
    : '';

  const rangeButtons = ['all', '5y', '2y', '1y', '6m']
    .map(key => {
      const labelMap = { all: c.rangeAll, '5y': c.range5y, '2y': c.range2y, '1y': c.range1y, '6m': c.range6m };
      return `<button type="button" data-horizon-range="${key}" aria-pressed="${range === key}">${e(labelMap[key])}</button>`;
    })
    .join('');

  const tableRowsHtml = visibleRecords
    .map(r => {
      const suiteMeta = taskHorizons.suites[r.suite];
      const src = taskHorizons.sources[r.sourceId];
      const p50Cell = `${formatHorizonDuration(r.p50HorizonMinutes, lang)} (${formatHorizonDuration(r.p50CiLowMinutes, lang)}–${formatHorizonDuration(r.p50CiHighMinutes, lang)})`;
      const p80Cell = r.p80HorizonMinutes != null
        ? `${formatHorizonDuration(r.p80HorizonMinutes, lang)} (${formatHorizonDuration(r.p80CiLowMinutes, lang)}–${formatHorizonDuration(r.p80CiHighMinutes, lang)})`
        : c.notReported;
      return (
        `<tr>` +
        `<td><time datetime="${e(r.releaseDate)}">${e(formatIsoDate(r.releaseDate, lang))}</time></td>` +
        `<td><button type="button" class="horizon-table-link" data-horizon-point="${e(r.id + ':' + (threshold === '80' ? 'p80' : 'p50'))}">${e(r.model)}</button></td>` +
        `<td>${e(suiteMeta.shortLabel[lang] || suiteMeta.shortLabel.en)}</td>` +
        `<td class="num">${e(p50Cell)}</td>` +
        `<td class="num">${e(p80Cell)}</td>` +
        `<td>${e(c.aiTimeMissing)}</td>` +
        `<td>${src ? `<a href="${e(src.url)}" target="_blank" rel="noopener noreferrer">${e(src.publisher)} ↗</a>` : ''}</td>` +
        `</tr>`
      );
    })
    .join('');

  const sourceListHtml = Object.values(taskHorizons.sources)
    .map(s => `<li><a href="${e(s.url)}" target="_blank" rel="noopener noreferrer">${e(s.title)} — ${e(s.locator)} ↗</a></li>`)
    .join('');

  return (
    `<section class="track track-horizon${zoomed ? ' is-zoomed' : ''}" id="chart-autonomy-horizon" data-i18n-ignore aria-labelledby="autonomy-horizon-title">` +
      `<div class="track-top">` +
        `<div class="horizon-title-wrap">` +
          `<span class="horizon-kicker">${e(c.kicker)}</span>` +
          `<h3 id="autonomy-horizon-title">${e(c.title)}</h3>` +
        `</div>` +
        headlineHtml +
        `<div class="track-actions">` +
          (zoomed ? `<button type="button" class="chart-download" data-horizon-download="autonomy-horizon">${e(c.download)}</button>` : '') +
          `<button type="button" class="horizon-zoom-button chart-zoom-button" data-horizon-zoom="autonomy-horizon" aria-label="${e(zoomed ? c.zoomExit : c.zoomExpand)}" aria-pressed="${zoomed}" title="${e(zoomed ? c.zoomExit : c.zoomExpand)}">` +
            `<svg viewBox="0 0 24 24" aria-hidden="true">${zoomed ? '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>' : '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'}</svg>` +
          `</button>` +
        `</div>` +
      `</div>` +
      `<p class="horizon-scope-badge">${e(c.scopeBadge)}</p>` +
      `<p class="track-description">${e(c.description)}</p>` +
      `<div class="horizon-controls">` +
        `<div class="horizon-control-group" role="group" aria-label="${e(c.thresholdLabel)}">` +
          `<span class="horizon-control-label">${e(c.thresholdLabel)}</span>` +
          `<button type="button" data-horizon-threshold="both" aria-pressed="${threshold === 'both'}">${e(c.thresholdBoth)}</button>` +
          `<button type="button" data-horizon-threshold="50" aria-pressed="${threshold === '50'}">${e(c.threshold50)}</button>` +
          `<button type="button" data-horizon-threshold="80" aria-pressed="${threshold === '80'}">${e(c.threshold80)}</button>` +
        `</div>` +
        `<div class="horizon-control-group" role="group" aria-label="${e(c.suiteLabel)}">` +
          `<span class="horizon-control-label">${e(c.suiteLabel)}</span>` +
          `<button type="button" data-horizon-suite="all" aria-pressed="${suite === 'all'}">${e(c.suiteAll)}</button>` +
          `<button type="button" data-horizon-suite="th11" aria-pressed="${suite === 'th11'}">${e(c.suiteTh11)}</button>` +
          `<button type="button" data-horizon-suite="q4" aria-pressed="${suite === 'q4'}">${e(c.suiteQ4)}</button>` +
        `</div>` +
        `<div class="horizon-control-group">` +
          `<button type="button" class="horizon-trend-toggle" data-horizon-trend aria-pressed="${showTrend}">${e(c.trendLabel)}</button>` +
        `</div>` +
      `</div>` +
      `<figure class="chart-figure horizon-figure">` +
        `<figcaption class="chart-takeaway">${e(c.takeaway)}</figcaption>` +
        `<div class="horizon-chart">` +
          `<div class="horizon-legend">${legendHtml}</div>` +
          renderTaskHorizonChartSvg(cutoff, { threshold, suite, range, showTrend, lang }) +
          `<p class="horizon-ci-note">${e(c.ciArrowNote)}</p>` +
          missingBanner +
          `<div class="chart-ranges horizon-ranges" role="group" aria-label="${e(c.rangeLabel)}">${rangeButtons}</div>` +
        `</div>` +
      `</figure>` +
      `<div class="track-context horizon-context">` +
        `<p><strong>${e(c.contextGapTitle)}:</strong> ${e(c.contextGapBody)}</p>` +
        `<p><strong>${e(c.contextReliabilityTitle)}:</strong> ${e(c.contextReliabilityBody)}</p>` +
        `<p><strong>${e(c.contextTimeTitle)}:</strong> ${e(c.contextTimeBody)}</p>` +
      `</div>` +
      `<details class="horizon-aeci-explorer"${aeciOpen ? ' open' : ''}>` +
        `<summary>${e(c.aeciSummary)}</summary>` +
        `<div class="aeci-panel">` +
          `<p class="aeci-disclaimer">${e(c.aeciDisclaimer)}</p>` +
          `<div class="aeci-controls">` +
            `<label for="aeci-scenario-slider" class="aeci-slider-label">${e(c.aeciSliderLabel)}: <output id="aeci-slider-output" for="aeci-scenario-slider">${e(aeci)}</output></label>` +
            `<input id="aeci-scenario-slider" type="range" min="186" max="300" step="1" value="${e(aeci)}" aria-valuemin="186" aria-valuemax="300" aria-valuenow="${e(aeci)}">` +
            `<div class="aeci-presets" role="group">` +
              `<button type="button" data-aeci-preset="186" aria-pressed="${aeci === 186}">${e(c.aeciPreset186)}</button>` +
              `<button type="button" data-aeci-preset="254" aria-pressed="${aeci === 254}">${e(c.aeciPreset254)}</button>` +
              `<button type="button" data-aeci-preset="300" aria-pressed="${aeci === 300}">${e(c.aeciPreset300)}</button>` +
            `</div>` +
          `</div>` +
          `<div id="aeci-scenario-readout" class="aeci-readout" aria-live="polite">${renderAeciReadoutHtml(aeci, lang)}</div>` +
          `<p class="aeci-case-note">${e(c.aeciCaseNote)}</p>` +
        `</div>` +
      `</details>` +
      `<details class="chart-data-table horizon-data-table"${tableOpen ? ' open' : ''}>` +
        `<summary>${e(c.tableSummary)} (${visibleRecords.length})</summary>` +
        `<div class="data-table-scroll"><table>` +
          `<caption>${e(c.tableCaption)}</caption>` +
          `<thead><tr><th>${e(c.colDate)}</th><th>${e(c.colModel)}</th><th>${e(c.colSuite)}</th><th>${e(c.colP50)}</th><th>${e(c.colP80)}</th><th>${e(c.colAiTime)}</th><th>${e(c.colSource)}</th></tr></thead>` +
          `<tbody>${tableRowsHtml}</tbody>` +
        `</table></div>` +
        `<details class="horizon-sources-sub"><summary>${e(c.sourcesHeading)}</summary><ul>${sourceListHtml}</ul></details>` +
      `</details>` +
    `</section>`
  );
}
