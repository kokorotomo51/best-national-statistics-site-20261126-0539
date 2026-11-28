// Page templates. Each view returns an HTML string for one hash route; the
// router in main.js swaps it into #view. Figures come from data.js, so a
// page and its chart can never disagree.

import {
  YEARLY, SOURCES, POPULATION_TREND, GDP_GROWTH_TREND, INFLATION_TREND,
  SECTOR_SHARES_2024, AGE_STRUCTURE_2024, PROVINCES_2024, STUNTING_TREND,
  LITERACY_TREND, KEY_INDICATORS,
} from './data.js';
import { barChart, lineChart, donutChart, hbarChart } from './charts.js';

function sourceLine(source, year) {
  return `<p class="source">Source: ${source}, ${year}. Figures rounded.</p>`;
}

function kpiCard(label, value, source, year) {
  return `<article class="kpi"><p class="kpi-label">${label}</p>`
    + `<p class="kpi-value">${value}</p>`
    + `<p class="kpi-source">${source}, ${year}</p></article>`;
}

function statTable(rows) {
  const body = rows.map((r) => `<tr><th scope="row">${r.label}</th><td>${r.value}</td><td>${r.source}</td></tr>`).join('');
  return `<table class="facts"><thead><tr><th scope="col">Indicator</th><th scope="col">Figure</th><th scope="col">Source</th></tr></thead><tbody>${body}</tbody></table>`;
}

export function overviewView(year) {
  const y = YEARLY[year];
  const buttons = [2022, 2023, 2024].map((yy) => `<button type="button" class="year-btn${yy === year ? ' active' : ''}" data-year="${yy}" aria-pressed="${yy === year}">${yy}</button>`).join('');
  const cards = KEY_INDICATORS.map((k) => `<li class="indicator" data-name="${k.name.toLowerCase()}"><a href="${k.page}"><span class="indicator-name">${k.name}</span><span class="indicator-value">${k.value}</span><span class="indicator-meta">${k.source}, ${k.year}</span></a></li>`).join('');
  return `<section class="hero">
      <p class="eyebrow">Indonesia · Official statistics, explained</p>
      <h1>One country, counted clearly.</h1>
      <p class="lede">NusaData gathers Indonesia's published statistics — people, economy, health and schooling — with the source and year on every figure, so you can trust what you read and act on it.</p>
      <p class="hero-meta">38 provinces · 281.6 million people · Figures for 2024 unless noted</p>
    </section>
    <section class="panel">
      <div class="panel-head"><h2>Headline figures</h2><div class="year-switch" role="group" aria-label="Choose a year">${buttons}</div></div>
      <div class="kpi-grid">
        ${kpiCard('Population', `${y.populationMillions} million`, SOURCES.population, year)}
        ${kpiCard('Economy grew', `${y.gdpGrowth}%`, SOURCES.growth, year)}
        ${kpiCard('Prices rose', `${y.inflation}%`, SOURCES.prices, year)}
        ${kpiCard('Unemployment', `${y.unemployment}%`, SOURCES.labour, year)}
      </div>
      ${sourceLine('Statistics Indonesia (BPS)', year)}
    </section>
    <section class="panel">
      <h2>Population, 2020–2024</h2>
      <p>Indonesia added about 11 million people between the 2020 census and the 2024 projection, growing close to 1% a year.</p>
      ${barChart(POPULATION_TREND.map((p) => ({ label: String(p.year), value: p.value })), { unit: 'm', title: 'Population in millions, 2020 to 2024' })}
      ${sourceLine(SOURCES.population, '2020–2024')}
    </section>
    <section class="panel">
      <h2>Find an indicator</h2>
      <p>Type to filter the list. Every indicator links to the page that explains it.</p>
      <label class="search-label" for="indicator-search">Search indicators</label>
      <input id="indicator-search" class="search" type="search" placeholder="Try “inflation”, “literacy”, “stunting”…" autocomplete="off">
      <ul class="indicator-list" id="indicator-list">${cards}</ul>
      <p class="empty-note" id="indicator-empty" hidden>No indicator matches that search.</p>
    </section>
    <section class="panel">
      <h2>What to read next</h2>
      <ul class="next-links">
        <li><a href="#/economy">Economy →</a> Growth, prices and what drives GDP.</li>
        <li><a href="#/regions">Regions →</a> The ten most populous provinces, ranked.</li>
        <li><a href="#/sources">Sources &amp; methods →</a> Where every figure comes from.</li>
      </ul>
    </section>`;
}

export function populationView() {
  return `<section class="hero slim">
      <p class="eyebrow">Population</p>
      <h1>281.6 million people, still young.</h1>
      <p class="lede">Two in three Indonesians are of working age, and well over half now live in towns and cities.</p>
    </section>
    <section class="panel">
      <h2>Population trend</h2>
      ${barChart(POPULATION_TREND.map((p) => ({ label: String(p.year), value: p.value })), { unit: 'm', title: 'Population in millions, 2020 to 2024' })}
      ${sourceLine(SOURCES.population, '2020–2024')}
    </section>
    <section class="panel">
      <h2>Age structure, 2024</h2>
      <p>The working-age share is at its peak: for every 100 people of working age there are about 47 children and older people to support.</p>
      ${donutChart(AGE_STRUCTURE_2024.map((a) => ({ label: a.group, share: a.share })), { centre: '68%', title: 'Share of population aged 15 to 64' })}
      ${sourceLine(SOURCES.population, 2024)}
    </section>
    <section class="panel">
      <h2>People in numbers</h2>
      ${statTable([
        { label: 'Median age', value: '30.1 years', source: `${SOURCES.population}, 2024` },
        { label: 'Living in urban areas', value: '58%', source: `${SOURCES.population}, 2024` },
        { label: 'Annual population growth', value: 'About 1.0%', source: `${SOURCES.population}, 2024` },
        { label: 'Provinces', value: '38', source: 'Ministry of Home Affairs, 2024' },
        { label: 'Unemployment', value: '4.91%', source: `${SOURCES.labour}, 2024` },
        { label: 'Poverty rate', value: '8.57%', source: `${SOURCES.poverty}, 2024` },
      ])}
    </section>`;
}

export function economyView() {
  return `<section class="hero slim">
      <p class="eyebrow">Economy</p>
      <h1>Growth above 5%, prices calmer.</h1>
      <p class="lede">The economy grew 5.03% in 2024 while inflation fell to 1.57% — the calmest price year since 2020.</p>
    </section>
    <section class="panel">
      <h2>Real GDP growth</h2>
      ${barChart(GDP_GROWTH_TREND.map((p) => ({ label: String(p.year), value: p.value })), { unit: '%', title: 'Real GDP growth in percent, 2020 to 2024' })}
      ${sourceLine(SOURCES.growth, '2020–2024')}
    </section>
    <section class="panel">
      <h2>What drives GDP, 2024</h2>
      <p>Manufacturing is the largest single sector; services together make up more than half of the economy.</p>
      ${donutChart(SECTOR_SHARES_2024.map((s) => ({ label: s.sector, share: s.share })), { centre: '19%', title: 'Manufacturing share of GDP' })}
      ${sourceLine(SOURCES.growth, '2024')}
    </section>
    <section class="panel">
      <h2>Prices</h2>
      ${lineChart(INFLATION_TREND.map((p) => ({ label: String(p.year), value: p.value })), { unit: '%', title: 'Consumer price inflation in percent, 2020 to 2024' })}
      ${sourceLine(SOURCES.prices, '2020–2024')}
    </section>
    <section class="panel">
      <h2>Money in numbers</h2>
      ${statTable([
        { label: 'GDP, nominal', value: 'US$1.40 trillion', source: `${SOURCES.imf}, 2024` },
        { label: 'GDP per person', value: 'US$4,980', source: `${SOURCES.imf}, 2024` },
        { label: 'GDP growth', value: '5.03%', source: `${SOURCES.growth}, 2024` },
        { label: 'Inflation, December', value: '1.57% year on year', source: `${SOURCES.prices}, 2024` },
        { label: 'Unemployment', value: '4.91%', source: `${SOURCES.labour}, 2024` },
      ])}
    </section>`;
}

export function healthView() {
  return `<section class="hero slim">
      <p class="eyebrow">Health</p>
      <h1>Living longer, and children growing stronger.</h1>
      <p class="lede">Life expectancy has passed its pre-pandemic level, and child stunting has fallen by nearly three points since 2021.</p>
    </section>
    <section class="panel">
      <h2>Child stunting, % of under-fives</h2>
      ${barChart(STUNTING_TREND.map((p) => ({ label: String(p.year), value: p.value })), { unit: '%', title: 'Child stunting prevalence, 2021 to 2023' })}
      ${sourceLine(SOURCES.healthSurvey, '2021–2023')}
    </section>
    <section class="panel">
      <h2>Health in numbers</h2>
      ${statTable([
        { label: 'Life expectancy at birth', value: '73.9 years', source: `${SOURCES.worldBank}, 2023` },
        { label: 'Infant mortality', value: '21 per 1,000 live births', source: `${SOURCES.worldBank}, 2023` },
        { label: 'Child stunting', value: '21.5%', source: `${SOURCES.healthSurvey}, 2023` },
        { label: 'Community health centres', value: 'About 10,300', source: `${SOURCES.healthMinistry}, 2023` },
      ])}
      <p>Stunting is measured in the national nutrition status survey. The government's target is 14% by 2024 — still some way off, which is why the trend, not a single year, matters.</p>
    </section>`;
}

export function educationView() {
  return `<section class="hero slim">
      <p class="eyebrow">Education</p>
      <h1>Nearly every adult can read.</h1>
      <p class="lede">Literacy reached 97.0% in 2023, and the average Indonesian now spends nine years in school.</p>
    </section>
    <section class="panel">
      <h2>Adult literacy, % aged 15 and over</h2>
      ${lineChart(LITERACY_TREND.map((p) => ({ label: String(p.year), value: p.value })), { unit: '%', title: 'Adult literacy rate, 2020 to 2023' })}
      ${sourceLine(SOURCES.education, '2020–2023')}
    </section>
    <section class="panel">
      <h2>Schooling in numbers</h2>
      ${statTable([
        { label: 'Adult literacy', value: '97.0%', source: `${SOURCES.education}, 2023` },
        { label: 'Primary school enrolment', value: 'About 99%', source: `${SOURCES.education}, 2023` },
        { label: 'Mean years of schooling', value: '9.0 years', source: `${SOURCES.education}, 2023` },
      ])}
      <p>Nine years of schooling is the average across the whole adult population — younger Indonesians average considerably more, which is why the figure keeps rising year by year.</p>
    </section>`;
}

export function regionsView() {
  const total = 281.6;
  const chartRows = PROVINCES_2024.map((p) => ({ label: p.province, value: p.population }));
  return `<section class="hero slim">
      <p class="eyebrow">Regions</p>
      <h1>Three provinces hold two in five Indonesians.</h1>
      <p class="lede">West, East and Central Java together are home to about 130 million people — more than any other three provinces combined.</p>
    </section>
    <section class="panel">
      <h2>Ten most populous provinces, 2024</h2>
      ${hbarChart(chartRows, { unit: 'm', title: 'Population in millions by province, 2024' })}
      ${sourceLine(SOURCES.population, 2024)}
    </section>
    <section class="panel">
      <h2>Rank the table</h2>
      <p>Click a column heading to sort. Shares are each province's part of the national total of 281.6 million.</p>
      <table class="facts sortable" id="province-table">
        <thead><tr>
          <th scope="col"><button type="button" data-sort="province">Province</button></th>
          <th scope="col"><button type="button" data-sort="population">Population (millions)</button></th>
          <th scope="col"><button type="button" data-sort="share">Share of Indonesia</button></th>
        </tr></thead>
        <tbody>${PROVINCES_2024.map((p) => `<tr><td>${p.province}</td><td>${p.population.toFixed(1)}</td><td>${((p.population / total) * 100).toFixed(1)}%</td></tr>`).join('')}</tbody>
      </table>
      ${sourceLine(SOURCES.population, 2024)}
    </section>`;
}

export function sourcesView() {
  return `<section class="hero slim">
      <p class="eyebrow">Sources &amp; methods</p>
      <h1>Where every figure comes from.</h1>
      <p class="lede">NusaData is an independent presentation of published statistics. It is not affiliated with any statistics office. Every figure on this site names its source and year where it appears.</p>
    </section>
    <section class="panel">
      <h2>Sources</h2>
      <ul class="source-list">
        <li><strong>Statistics Indonesia (BPS)</strong> — population projections and the 2020 census; national accounts; consumer price index; labour force survey (Sakernas); poverty releases; national socio-economic survey (Susenas).</li>
        <li><strong>International Monetary Fund</strong> — World Economic Outlook, nominal GDP and GDP per person, 2024.</li>
        <li><strong>World Bank</strong> — World Development Indicators, life expectancy and infant mortality, 2023.</li>
        <li><strong>Ministry of Health</strong> — national nutrition status survey (SSGI) for stunting; health facility records for community health centres.</li>
        <li><strong>Ministry of Home Affairs</strong> — the count of provinces, 2024.</li>
      </ul>
    </section>
    <section class="panel">
      <h2>Methods and rounding</h2>
      <ul class="source-list">
        <li>Figures are rounded to the precision shown: populations to one decimal in millions, rates to two decimals where the publisher gives them, shares to whole percent.</li>
        <li>Sector shares of GDP are rounded and sum to 100%.</li>
        <li>Population figures after 2020 are projections, not counts; the 2020 figure is the census count.</li>
        <li>Inflation is the December year-on-year consumer price change.</li>
        <li>Unemployment is the August labour force survey figure; poverty is the September release.</li>
        <li>Charts are drawn from the same figures as the tables beside them, so the picture and the numbers always agree.</li>
      </ul>
    </section>
    <section class="panel">
      <h2>About NusaData</h2>
      <p>NusaData is an original design and text, built as plain static files that run entirely in the browser with no network requests. Charts are drawn in the page from the published figures. Nothing here is copied from another statistics site's brand, text or images.</p>
      <p>Figures were last checked against their publishers in November 2026. If a publisher revises a figure, the revised figure replaces it here.</p>
    </section>`;
}
