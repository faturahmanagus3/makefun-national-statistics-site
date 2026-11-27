// Page renderers: one function per route, each returning the HTML for the
// <main> element. Charts come from charts.js, figures from data.js.

import {
  HEADLINES, POPULATION_SERIES, POPULATION_SOURCE, GROWTH_SERIES, GROWTH_SOURCE,
  GDP_USD_SERIES, GDP_USD_SOURCE, INFLATION_SERIES, INFLATION_SOURCE, INFLATION_2025,
  UNEMPLOYMENT_SERIES, UNEMPLOYMENT_SOURCE, POVERTY_SERIES, POVERTY_SOURCE,
  TRADE_SERIES, TRADE_SOURCE, SECTORS_2024, SECTORS_SOURCE, ISLANDS_2025, ISLANDS_SOURCE,
  PROVINCES_2024, PROVINCES_SOURCE, INDICATORS, SOURCES, RETRIEVED,
} from './data.js';
import { barChart, lineChart, hbarChart, donutChart, DONUT_COLORS } from './charts.js';
import { fmtFixed, esc } from './format.js';

function sourceNote(text) {
  return `<p class="source-note">Source: ${esc(text)}</p>`;
}

function card(title, body, note) {
  return `<section class="card"><h2>${esc(title)}</h2>${body}${note ? sourceNote(note) : ''}</section>`;
}

export function viewOverview() {
  const kpis = HEADLINES.map((k) => `
    <article class="kpi">
      <p class="kpi-label">${esc(k.label)}</p>
      <p class="kpi-value">${esc(k.value)}</p>
      <p class="kpi-detail">${esc(k.detail)}</p>
      <p class="kpi-source">${esc(k.source)}</p>
    </article>`).join('');
  const pop = lineChart(POPULATION_SERIES, { title: 'Population of Indonesia, millions', every: 3, digits: 0, color: '#0e6e6b' });
  const growth = barChart(GROWTH_SERIES.map((p) => ({ label: String(p.year), value: p.value })), { title: 'Real GDP growth, percent', digits: 2, color: '#b91c2e' });
  return `
    <section class="hero">
      <h1>Indonesia, in figures</h1>
      <p class="lede">The essential statistics of the world's fourth most populous country —
      its people, its economy, its prices and its work — drawn from official releases and
      cited to the publisher and period of every figure.</p>
    </section>
    <section class="kpi-grid">${kpis}</section>
    <div class="two-col">
      ${card('Population keeps climbing past 284 million', pop, POPULATION_SOURCE + ' — 284.4 million at mid-2025')}
      ${card('Growth near 5% for a decade, one pandemic dip', growth, GROWTH_SOURCE)}
    </div>
    <section class="card">
      <h2>Where to go next</h2>
      <ul class="link-list">
        <li><a href="#/economy">Economy</a> — GDP in dollars, the industries behind it, trade and inflation in detail.</li>
        <li><a href="#/people">People</a> — population by island, work, poverty and human development.</li>
        <li><a href="#/provinces">Provinces</a> — the ten largest provinces, searchable and sortable.</li>
        <li><a href="#/indicators">Indicator explorer</a> — every figure on this site in one searchable table.</li>
      </ul>
    </section>`;
}

export function viewEconomy() {
  const gdp = lineChart(GDP_USD_SERIES, { title: 'GDP in US dollars, billions', digits: 0, color: '#3f6db3' });
  const infl = barChart(INFLATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })), { title: 'Inflation, December year on year', digits: 2, color: '#c98a12' });
  const infl25 = barChart(INFLATION_2025.map((p) => ({ label: p.month, value: p.value })), { title: 'Inflation through 2025 by month', digits: 2, color: '#0e6e6b' });
  const donut = donutChart(SECTORS_2024, { title: 'Shares of GDP by industry, 2024', centerTop: 'GDP 2024', centerBottom: 'by industry' });
  const legend = SECTORS_2024.map((s, i) => `
    <li><span class="swatch" style="background:${DONUT_COLORS[i % DONUT_COLORS.length]}"></span>${esc(s.name)} — <strong>${fmtFixed(s.share, 2)}%</strong></li>`).join('');
  const tradeRows = TRADE_SERIES.map((t) => `
    <tr><td>${t.year}</td><td>${fmtFixed(t.exports, 1)}</td><td>${fmtFixed(t.imports, 1)}</td>
    <td class="pos">+${fmtFixed(t.exports - t.imports, 1)}</td></tr>`).join('');
  return `
    <section class="hero"><h1>Economy</h1>
    <p class="lede">A US$1.4 trillion economy growing at about 5% a year, with inflation back
    inside its target band and a trade surplus every month since May 2020.</p></section>
    <div class="two-col">
      ${card('GDP in US dollars', gdp, GDP_USD_SOURCE + ' — 2024: US$1,396 billion; per capita US$4,960 (BPS) or US$16,515 at PPP (World Bank)')}
      ${card('What the economy is made of, 2024', `<div class="donut-wrap">${donut}<ul class="legend">${legend}</ul></div>`, SECTORS_SOURCE)}
    </div>
    <div class="two-col">
      ${card('Inflation: the 2022 spike has passed', infl, INFLATION_SOURCE)}
      ${card('Inflation through 2025, month by month', infl25, 'BPS monthly releases — October 2025: 2.86% year on year, core 2.36%')}
    </div>
    <section class="card">
      <h2>Merchandise trade (US$ billion)</h2>
      <table class="data-table"><thead><tr><th>Year</th><th>Exports</th><th>Imports</th><th>Balance</th></tr></thead>
      <tbody>${tradeRows}</tbody></table>
      <p>Indonesia has run a monthly goods surplus without interruption since May 2020.
      Its largest export market is China, followed by the United States, India and Japan.</p>
      ${sourceNote(TRADE_SOURCE)}
    </section>`;
}

export function viewPeople() {
  const unemp = lineChart(UNEMPLOYMENT_SERIES, { title: 'Open unemployment rate, February', digits: 2, color: '#7a4fa3' });
  const poverty = lineChart(POVERTY_SERIES, { title: 'Poverty rate, March', digits: 2, color: '#b91c2e' });
  const islands = hbarChart(ISLANDS_2025.map((i) => ({ label: i.name.length > 26 ? 'All other islands' : i.name, value: i.people })), { title: 'Population by island group, millions', digits: 1, unit: ' M', color: '#0e6e6b' });
  return `
    <section class="hero"><h1>People</h1>
    <p class="lede">284.4 million people, more than half of them on Java. Work is plentiful by
    historical standards — unemployment is at a three-decade low — and poverty, at 8.47%,
    is the lowest ever recorded.</p></section>
    <div class="two-col">
      ${card('Unemployment at a 30-year low', unemp, UNEMPLOYMENT_SOURCE + ' — labour force 153.05 million, 145.77 million in work (Feb 2025)')}
      ${card('Poverty keeps falling', poverty, POVERTY_SOURCE + ' — poverty line Rp609,160 per person per month (Mar 2025)')}
    </div>
    ${card('One country, two islands hold four people in five', islands, ISLANDS_SOURCE)}
    <section class="card">
      <h2>Human development</h2>
      <p>Indonesia's Human Development Index reached <strong>75.02 in 2024</strong> (BPS, "high"
      category), up from 74.39 in 2023. Life expectancy at birth is <strong>74.15 years</strong>.
      The highest provincial HDI is Jakarta's 84.15; the lowest is Highland Papua's 54.43 —
      the development gap between the capital and the eastern provinces is the country's
      central statistical story.</p>
      ${sourceNote('BPS — Indeks Pembangunan Manusia 2024')}
    </section>`;
}

export function viewProvinces(state) {
  const q = (state.provQ || '').toLowerCase();
  const sort = state.sort || 'people';
  let rows = PROVINCES_2024.filter((p) => p.name.toLowerCase().includes(q) || p.island.toLowerCase().includes(q));
  rows = rows.slice().sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : b.people - a.people);
  const chart = hbarChart(PROVINCES_2024.map((p) => ({ label: p.name, value: p.people })), { title: 'Ten most populous provinces, millions', digits: 2, unit: ' M' });
  const body = rows.map((p, i) => `
    <tr><td>${i + 1}</td><td><strong>${esc(p.name)}</strong></td><td>${esc(p.capital)}</td>
    <td>${esc(p.island)}</td><td>${fmtFixed(p.people, 2)} M</td><td>${fmtFixed((p.people / 281.6) * 100, 1)}%</td></tr>`).join('');
  return `
    <section class="hero"><h1>Provinces</h1>
    <p class="lede">Indonesia has 38 provinces. The three Javanese giants — West, East and
    Central Java — hold 130 million people between them, nearly half the nation.</p></section>
    ${card('The ten most populous provinces', chart, PROVINCES_SOURCE)}
    <section class="card">
      <h2>Search and sort the table</h2>
      <div class="controls">
        <label>Search <input id="prov-search" type="search" value="${esc(state.provQ || '')}" placeholder="province or island…"></label>
        <label>Sort by
          <select id="prov-sort">
            <option value="people" ${sort === 'people' ? 'selected' : ''}>Population, largest first</option>
            <option value="name" ${sort === 'name' ? 'selected' : ''}>Name, A–Z</option>
          </select>
        </label>
      </div>
      <table class="data-table"><thead><tr><th>#</th><th>Province</th><th>Capital</th><th>Island</th><th>Population</th><th>Share of Indonesia</th></tr></thead>
      <tbody>${body || '<tr><td colspan="6">No province matches that search.</td></tr>'}</tbody></table>
      ${sourceNote(PROVINCES_SOURCE + '; shares computed against the 281.6 million total')}
    </section>`;
}

export function viewIndicators(state) {
  const q = (state.indQ || '').toLowerCase();
  const cat = state.cat || 'All';
  const cats = ['All', ...new Set(INDICATORS.map((i) => i.category))];
  const rows = INDICATORS.filter((i) =>
    (cat === 'All' || i.category === cat) &&
    (i.name.toLowerCase().includes(q) || i.source.toLowerCase().includes(q)));
  const body = rows.map((i) => `
    <tr><td><strong>${esc(i.name)}</strong></td><td>${esc(i.category)}</td>
    <td class="num">${esc(i.value)}</td><td>${esc(i.unit)}</td><td>${esc(i.period)}</td><td>${esc(i.source)}</td></tr>`).join('');
  const options = cats.map((c) => `<option value="${esc(c)}" ${c === cat ? 'selected' : ''}>${esc(c)}</option>`).join('');
  return `
    <section class="hero"><h1>Indicator explorer</h1>
    <p class="lede">Every headline figure behind this site — ${INDICATORS.length} indicators,
    each with its unit, period and publisher. Filter by category or search by name.</p></section>
    <section class="card">
      <div class="controls">
        <label>Search <input id="ind-search" type="search" value="${esc(state.indQ || '')}" placeholder="inflation, GDP, wage…"></label>
        <label>Category <select id="ind-cat">${options}</select></label>
      </div>
      <table class="data-table"><thead><tr><th>Indicator</th><th>Category</th><th>Value</th><th>Unit</th><th>Period</th><th>Publisher</th></tr></thead>
      <tbody>${body || '<tr><td colspan="6">No indicator matches that search.</td></tr>'}</tbody></table>
      ${sourceNote('Publishers as listed; figures retrieved ' + RETRIEVED)}
    </section>`;
}

export function viewSources() {
  const list = SOURCES.map((s) => `<li><strong>${esc(s.name)}</strong> — ${esc(s.what)}</li>`).join('');
  return `
    <section class="hero"><h1>Method &amp; sources</h1>
    <p class="lede">How this site is put together, and where every number comes from.</p></section>
    <section class="card">
      <h2>Method</h2>
      <p>NusaData is a reading room, not a statistics producer: it republishes official
      figures unchanged, each labelled with its publisher and reference period, and computes
      nothing except shares of published totals (which it flags where it does so). Series use
      consistent readings — February labour surveys, March poverty surveys, December
      inflation — so years are comparable. Figures were retrieved on ${esc(RETRIEVED)}.</p>
      <p>Definitions follow the publishers: the open unemployment rate (TPT) is the share of
      the labour force without work but available for it; the poverty rate is the share of
      people below the BPS poverty line (Rp609,160 per person per month in March 2025); the
      HDI combines life expectancy, schooling and adjusted per-capita expenditure.</p>
    </section>
    <section class="card">
      <h2>Publishers</h2>
      <ul class="link-list">${list}</ul>
      <p>Where BPS and the World Bank publish the same concept differently (for example GDP
      per capita of US$4,960 from BPS against US$4,942 in the WDI), the site shows the figure
      under the name of the publisher it took it from.</p>
    </section>`;
}
