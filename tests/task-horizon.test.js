import test from 'node:test';
import assert from 'node:assert/strict';
import { taskHorizons } from '../lib/task-horizons-data.js';
import {
  formatHorizonDuration,
  computeAeciHorizon,
  buildHorizonPlotData,
  horizonCard,
  renderTaskHorizonSection,
  renderAeciReadoutHtml
} from '../lib/task-horizon.js';

test('task-horizons.json keeps human reference durations, CIs, missing 80% pooled values, and unfabricated AI runtime explicit', () => {
  assert.equal(taskHorizons.records.length, 52);
  for (const src of Object.values(taskHorizons.sources)) {
    assert.match(src.url, /^https:\/\//);
  }
  for (const r of taskHorizons.records) {
    assert.ok(r.p50HorizonMinutes > 0, r.id);
    assert.ok(r.p50CiLowMinutes <= r.p50HorizonMinutes && r.p50HorizonMinutes <= r.p50CiHighMinutes, r.id);
    assert.equal(r.aiExecutionTime, null, 'AI runtime must not be conflated with human reference duration');
    if (r.suite === 'q4_pooled') {
      assert.equal(r.p80HorizonMinutes, null, 'Pooled Q4 suite does not publish 80% horizon');
    } else {
      assert.ok(r.p80HorizonMinutes > 0, r.id);
      assert.ok(r.p80HorizonMinutes < r.p50HorizonMinutes, r.id + ' p80 < p50');
    }
  }
});

test('AECI formula H(A) = 1 week * 2^((A - 186)/5) keeps fixed 50% threshold and reaches >100,000 years at AECI 300', () => {
  const base = computeAeciHorizon(186);
  assert.equal(base.weeks, 1);
  assert.equal(base.fixedSuccessPct, 50);

  const doubleOne = computeAeciHorizon(191);
  assert.equal(doubleOne.weeks, 2);

  const extreme = computeAeciHorizon(300);
  assert.equal(extreme.isExtreme, true);
  assert.ok(extreme.years > 100000);
  assert.match(renderAeciReadoutHtml(186, 'en'), /AECI 186: ~1 week/);
  assert.match(renderAeciReadoutHtml(300, 'en'), /&gt;100,000 years \(theoretical extrapolation\)/);
  assert.match(renderAeciReadoutHtml(300, 'de'), /&gt;100\.000 Jahre \(theoretische Extrapolation\)/);
});

test('plot builder separates incompatible METR protocols, surfaces missing 80% Q4 records, and filters cleanly by cutoff & range', () => {
  const full80 = buildHorizonPlotData('2026-12-11', { threshold: '80', suite: 'all', range: 'all', showTrend: true, lang: 'en' });
  const ids = full80.series.map(s => s.id);
  assert.ok(ids.includes('th1_1_p80'));
  assert.ok(ids.includes('q4_th2_verifiable_p80'));
  assert.ok(!ids.includes('q4_pooled_p50'));
  assert.equal(full80.missing80Records.length, 15, 'Pooled Q4 records explicitly marked missing rather than interpolated');
  assert.ok(Math.pow(10, full80.logMax) <= 20000, 'Log scale stays anchored to empirical benchmark domain');

  const early = buildHorizonPlotData('2025-01-01', { threshold: 'both', suite: 'all', range: 'all' });
  assert.ok(early.visibleRecords.every(r => r.releaseDate <= '2025-01-01'));
});

test('bilingual cards and companion section explicitly state non-clinical scope, reliability gaps, and missing AI execution time', () => {
  const enCard = horizonCard('th-q4_pooled-gpt_6_astra:p50', 'en');
  assert.match(enCard.finding.headline, /50% success: 40\.3 h/);
  assert.match(enCard.setup, /not clinical validation/i);
  assert.match(enCard.setup, /AI execution time: Not reported/);

  const missing80Card = horizonCard('th-q4_pooled-gpt_6_astra:p80_missing', 'de');
  assert.match(missing80Card.finding.headline, /80 %-Zeithorizont: Nicht ausgewiesen/);
  assert.match(missing80Card.limitations, /keine 100-%-Zuverlässigkeit/);

  const html = renderTaskHorizonSection('2026-12-11', { threshold: 'both', suite: 'all', range: 'all', lang: 'en' });
  assert.match(html, /id="chart-autonomy-horizon"/);
  assert.match(html, /General AI \/ software-oriented benchmark — not clinical validation/);
  assert.doesNotMatch(html, /class="horizon-aeci-explorer" open/);
  assert.doesNotMatch(html, /class="chart-data-table horizon-data-table" open/);
  assert.equal(formatHorizonDuration(1044.78, 'en'), '17.4 h');
  assert.equal(formatHorizonDuration(1044.78, 'de'), '17,4 Std.');
});
