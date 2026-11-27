// NusaData — Indonesia in figures.
// Every figure below is a published official statistic. Each series names its
// publisher and reference period; the figures were transcribed from the
// publishers' releases (BPS Berita Resmi Statistik and the World Bank's World
// Development Indicators) on 28 November 2026. Nothing here is estimated by
// this site: where a number is a share of a published total, the site says so.

export const RETRIEVED = '28 November 2026';

export const HEADLINES = [
  { id: 'population', label: 'Population', value: '284.4 million', detail: 'Mid-year 2025 · 4th largest country on earth', source: 'BPS, mid-year population 2025' },
  { id: 'gdp', label: 'GDP', value: 'US$1.40 trillion', detail: '2024 · Rp22,139 trillion at current prices', source: 'World Bank WDI 2024; BPS' },
  { id: 'growth', label: 'Economic growth', value: '5.03%', detail: '2024, year on year · a decade near 5%', source: 'BPS, February 2025 release' },
  { id: 'inflation', label: 'Inflation', value: '2.86%', detail: 'October 2025, year on year · inside the 2.5±1% target band', source: 'BPS, November 2025 release' },
  { id: 'unemployment', label: 'Unemployment', value: '4.76%', detail: 'February 2025 · lowest in three decades', source: 'BPS Sakernas, February 2025' },
  { id: 'poverty', label: 'Poverty rate', value: '8.47%', detail: 'March 2025 · lowest ever recorded · 23.85 million people', source: 'BPS Susenas, March 2025' },
];

// Mid-year population, millions of people. BPS population estimates and
// censuses (SP2010, SUPAS 2015, SP2020), Statistik Indonesia yearbooks.
export const POPULATION_SERIES = [
  { year: 2010, value: 237.6 }, { year: 2011, value: 241.0 }, { year: 2012, value: 244.8 },
  { year: 2013, value: 248.4 }, { year: 2014, value: 252.2 }, { year: 2015, value: 255.6 },
  { year: 2016, value: 258.5 }, { year: 2017, value: 261.4 }, { year: 2018, value: 264.2 },
  { year: 2019, value: 266.9 }, { year: 2020, value: 270.2 }, { year: 2021, value: 272.7 },
  { year: 2022, value: 275.7 }, { year: 2023, value: 278.7 }, { year: 2024, value: 281.6 },
  { year: 2025, value: 284.4 },
];
export const POPULATION_SOURCE = 'BPS — censuses, SUPAS and mid-year estimates';

// Real GDP growth, percent year on year. BPS national accounts.
export const GROWTH_SERIES = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 }, { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 }, { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];
export const GROWTH_SOURCE = 'BPS — national accounts, February 2025 release';

// Nominal GDP, billions of US dollars. World Bank, World Development
// Indicators (series NY.GDP.MKTP.CD).
export const GDP_USD_SERIES = [
  { year: 2018, value: 1042 }, { year: 2019, value: 1119 }, { year: 2020, value: 1058 },
  { year: 2021, value: 1186 }, { year: 2022, value: 1319 }, { year: 2023, value: 1431 },
  { year: 2024, value: 1396 },
];
export const GDP_USD_SOURCE = 'World Bank — World Development Indicators';

// Consumer price inflation, December year on year, percent. BPS.
export const INFLATION_SERIES = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 }, { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 }, { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];
export const INFLATION_SOURCE = 'BPS — consumer price index, December readings';

// Monthly inflation through 2025, year on year, percent. BPS monthly releases.
export const INFLATION_2025 = [
  { month: 'Jan', value: 0.76 }, { month: 'Feb', value: -0.09 }, { month: 'Mar', value: 1.03 },
  { month: 'Apr', value: 1.95 }, { month: 'May', value: 1.60 }, { month: 'Jun', value: 1.87 },
  { month: 'Jul', value: 2.37 }, { month: 'Aug', value: 2.31 }, { month: 'Sep', value: 2.65 },
  { month: 'Oct', value: 2.86 },
];

// Open unemployment rate (TPT), February readings, percent of the labour
// force. BPS National Labour Force Survey (Sakernas).
export const UNEMPLOYMENT_SERIES = [
  { year: 2019, value: 5.01 }, { year: 2020, value: 4.94 }, { year: 2021, value: 6.26 },
  { year: 2022, value: 5.83 }, { year: 2023, value: 5.45 }, { year: 2024, value: 4.82 },
  { year: 2025, value: 4.76 },
];
export const UNEMPLOYMENT_SOURCE = 'BPS — Sakernas, February rounds';

// Poverty rate, March readings, percent of population below the national
// poverty line. BPS National Socio-Economic Survey (Susenas).
export const POVERTY_SERIES = [
  { year: 2020, value: 9.78 }, { year: 2021, value: 10.14 }, { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 }, { year: 2024, value: 9.03 }, { year: 2025, value: 8.47 },
];
export const POVERTY_SOURCE = 'BPS — Susenas, March rounds';

// Merchandise trade, billions of US dollars. BPS foreign trade statistics.
export const TRADE_SERIES = [
  { year: 2021, exports: 231.6, imports: 196.3 },
  { year: 2022, exports: 291.9, imports: 237.4 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];
export const TRADE_SOURCE = 'BPS — exports and imports of goods';

// Shares of GDP by industry, 2024, percent of total. BPS national accounts.
export const SECTORS_2024 = [
  { name: 'Manufacturing', share: 18.98 },
  { name: 'Wholesale & retail trade', share: 13.07 },
  { name: 'Agriculture, forestry & fishing', share: 12.61 },
  { name: 'Construction', share: 10.09 },
  { name: 'Mining & quarrying', share: 9.15 },
  { name: 'All other industries', share: 36.10 },
];
export const SECTORS_SOURCE = 'BPS — GDP by industry, 2024 (other = remainder)';

// Population by island group, SUPAS 2025 intercensal survey. BPS.
export const ISLANDS_2025 = [
  { name: 'Java', people: 158.41, share: 55.65 },
  { name: 'Sumatra', people: 62.32, share: 21.89 },
  { name: 'Kalimantan, Sulawesi, Bali & Nusa Tenggara, Maluku & Papua', people: 63.94, share: 22.46 },
];
export const ISLANDS_SOURCE = 'BPS — SUPAS 2025 (third row is the published remainder)';

// The ten most populous provinces, mid-2024, millions of people. BPS.
export const PROVINCES_2024 = [
  { name: 'West Java', capital: 'Bandung', people: 50.35, island: 'Java' },
  { name: 'East Java', capital: 'Surabaya', people: 41.81, island: 'Java' },
  { name: 'Central Java', capital: 'Semarang', people: 37.89, island: 'Java' },
  { name: 'North Sumatra', capital: 'Medan', people: 15.59, island: 'Sumatra' },
  { name: 'Banten', capital: 'Serang', people: 12.43, island: 'Java' },
  { name: 'Jakarta', capital: '— (capital city)', people: 10.68, island: 'Java' },
  { name: 'South Sulawesi', capital: 'Makassar', people: 9.46, island: 'Sulawesi' },
  { name: 'Lampung', capital: 'Bandar Lampung', people: 9.42, island: 'Sumatra' },
  { name: 'South Sumatra', capital: 'Palembang', people: 8.84, island: 'Sumatra' },
  { name: 'Riau', capital: 'Pekanbaru', people: 6.73, island: 'Sumatra' },
];
export const PROVINCES_SOURCE = 'BPS — population by province, mid-2024 (national total 281.6 million, 38 provinces)';

// The full indicator table: one row per published figure, each with its
// publisher and period so a reader can check it at the source.
export const INDICATORS = [
  { name: 'Population (mid-year)', category: 'People', value: '284,438,800', unit: 'people', period: '2025', source: 'BPS' },
  { name: 'Population growth', category: 'People', value: '1.01', unit: '% per year', period: '2024–2025', source: 'BPS' },
  { name: 'Share living on Java', category: 'People', value: '55.65', unit: '%', period: '2025', source: 'BPS SUPAS' },
  { name: 'Provinces', category: 'People', value: '38', unit: 'provinces', period: '2025', source: 'BPS' },
  { name: 'Human Development Index', category: 'People', value: '75.02', unit: 'index (0–100)', period: '2024', source: 'BPS' },
  { name: 'Life expectancy at birth', category: 'People', value: '74.15', unit: 'years', period: '2024', source: 'BPS' },
  { name: 'GDP at current prices', category: 'Economy', value: '22,139.0', unit: 'Rp trillion', period: '2024', source: 'BPS' },
  { name: 'GDP in US dollars', category: 'Economy', value: '1,396', unit: 'US$ billion', period: '2024', source: 'World Bank' },
  { name: 'GDP per capita', category: 'Economy', value: '4,960', unit: 'US$', period: '2024', source: 'BPS' },
  { name: 'GDP per capita (PPP)', category: 'Economy', value: '16,515', unit: 'international $', period: '2024', source: 'World Bank' },
  { name: 'Real GDP growth', category: 'Economy', value: '5.03', unit: '% y/y', period: '2024', source: 'BPS' },
  { name: 'Manufacturing share of GDP', category: 'Economy', value: '18.98', unit: '%', period: '2024', source: 'BPS' },
  { name: 'Government debt to GDP', category: 'Economy', value: '38.7', unit: '% of GDP', period: '2024', source: 'IMF' },
  { name: 'Exports of goods', category: 'Trade', value: '264.7', unit: 'US$ billion', period: '2024', source: 'BPS' },
  { name: 'Imports of goods', category: 'Trade', value: '233.7', unit: 'US$ billion', period: '2024', source: 'BPS' },
  { name: 'Trade balance', category: 'Trade', value: '+31.0', unit: 'US$ billion', period: '2024', source: 'BPS' },
  { name: 'Largest export market', category: 'Trade', value: 'China', unit: 'then USA, India, Japan', period: '2024', source: 'BPS' },
  { name: 'Inflation (year on year)', category: 'Prices', value: '2.86', unit: '%', period: 'Oct 2025', source: 'BPS' },
  { name: 'Core inflation (year on year)', category: 'Prices', value: '2.36', unit: '%', period: 'Oct 2025', source: 'BPS' },
  { name: 'Consumer price index', category: 'Prices', value: '109.04', unit: 'index (2022=100)', period: 'Oct 2025', source: 'BPS' },
  { name: 'Inflation target band', category: 'Prices', value: '2.5 ± 1', unit: '%', period: '2025', source: 'Bank Indonesia' },
  { name: 'Open unemployment rate', category: 'Labour', value: '4.76', unit: '%', period: 'Feb 2025', source: 'BPS Sakernas' },
  { name: 'Labour force', category: 'Labour', value: '153.05', unit: 'million people', period: 'Feb 2025', source: 'BPS Sakernas' },
  { name: 'People in work', category: 'Labour', value: '145.77', unit: 'million people', period: 'Feb 2025', source: 'BPS Sakernas' },
  { name: 'People unemployed', category: 'Labour', value: '7.28', unit: 'million people', period: 'Feb 2025', source: 'BPS Sakernas' },
  { name: 'Average monthly wage', category: 'Labour', value: '3.09', unit: 'Rp million', period: 'Feb 2025', source: 'BPS Sakernas' },
  { name: 'Poverty rate', category: 'Welfare', value: '8.47', unit: '%', period: 'Mar 2025', source: 'BPS Susenas' },
  { name: 'People in poverty', category: 'Welfare', value: '23.85', unit: 'million people', period: 'Mar 2025', source: 'BPS Susenas' },
  { name: 'Poverty line', category: 'Welfare', value: '609,160', unit: 'Rp per person per month', period: 'Mar 2025', source: 'BPS Susenas' },
  { name: 'Gini ratio', category: 'Welfare', value: '0.375', unit: 'index (0–1)', period: 'Mar 2025', source: 'BPS Susenas' },
];

export const SOURCES = [
  { name: 'BPS — Statistics Indonesia (bps.go.id)', what: 'Population, national accounts, prices, labour, poverty and trade. Berita Resmi Statistik releases of February, May and November 2025 and the Statistik Indonesia yearbook.' },
  { name: 'World Bank — World Development Indicators', what: 'GDP in US dollars and PPP terms, GDP per capita (data.worldbank.org, series NY.GDP.MKTP.CD and NY.GDP.PCAP.CD).' },
  { name: 'Bank Indonesia (bi.go.id)', what: 'Inflation analysis and the 2.5±1% target band, October 2025.' },
  { name: 'International Monetary Fund', what: 'General government gross debt as a share of GDP, 2024.' },
];
