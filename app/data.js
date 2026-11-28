// NusaData figures: rounded published statistics for Indonesia, each with its
// source and year. Values are rounded to the precision shown; the Sources &
// methods page explains the rounding and lists every source in full.

export const YEARS = [2022, 2023, 2024];

export const YEARLY = {
  2022: {
    populationMillions: 275.8,
    populationGrowth: 1.0,
    gdpGrowth: 5.31,
    inflation: 5.51,
    unemployment: 5.86,
    poverty: 9.57,
  },
  2023: {
    populationMillions: 278.7,
    populationGrowth: 1.0,
    gdpGrowth: 5.05,
    inflation: 2.61,
    unemployment: 5.45,
    poverty: 9.36,
  },
  2024: {
    populationMillions: 281.6,
    populationGrowth: 1.0,
    gdpGrowth: 5.03,
    inflation: 1.57,
    unemployment: 4.91,
    poverty: 8.57,
  },
};

export const SOURCES = {
  population: 'Statistics Indonesia (BPS), population projection',
  growth: 'Statistics Indonesia (BPS), national accounts release',
  prices: 'Statistics Indonesia (BPS), consumer price index, December year-on-year',
  labour: 'Statistics Indonesia (BPS), labour force survey (Sakernas), August',
  poverty: 'Statistics Indonesia (BPS), poverty release, September',
  imf: 'International Monetary Fund, World Economic Outlook',
  worldBank: 'World Bank, World Development Indicators',
  healthSurvey: 'Ministry of Health, national nutrition status survey (SSGI)',
  healthMinistry: 'Ministry of Health, health facility records',
  education: 'Statistics Indonesia (BPS), national socio-economic survey (Susenas)',
};

// Population trend, millions. 2020 is the census count; later years are
// BPS projections, rounded to one decimal.
export const POPULATION_TREND = [
  { year: 2020, value: 270.2, note: 'Census' },
  { year: 2021, value: 272.5, note: 'Projection' },
  { year: 2022, value: 275.8, note: 'Projection' },
  { year: 2023, value: 278.7, note: 'Projection' },
  { year: 2024, value: 281.6, note: 'Projection' },
];

// Real GDP growth, percent, year on year (BPS).
export const GDP_GROWTH_TREND = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Consumer price inflation, percent, December year on year (BPS).
export const INFLATION_TREND = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Shares of GDP by sector, percent, 2024, rounded (BPS). Shares are rounded
// and sum to 100.
export const SECTOR_SHARES_2024 = [
  { sector: 'Manufacturing', share: 19 },
  { sector: 'Trade, hotels & restaurants', share: 13 },
  { sector: 'Agriculture & fishing', share: 12 },
  { sector: 'Construction', share: 10 },
  { sector: 'Mining & quarrying', share: 9 },
  { sector: 'Other services', share: 37 },
];

// Age structure, percent of population, 2024 projection, rounded (BPS).
export const AGE_STRUCTURE_2024 = [
  { group: 'Aged 0–14', share: 25 },
  { group: 'Aged 15–64', share: 68 },
  { group: 'Aged 65 and over', share: 7 },
];

// Ten most populous provinces, 2024 projection in millions, rounded (BPS).
export const PROVINCES_2024 = [
  { province: 'West Java', population: 49.9 },
  { province: 'East Java', population: 41.8 },
  { province: 'Central Java', population: 38.0 },
  { province: 'North Sumatra', population: 16.0 },
  { province: 'Banten', population: 12.4 },
  { province: 'Jakarta', population: 10.6 },
  { province: 'South Sulawesi', population: 9.5 },
  { province: 'Lampung', population: 9.4 },
  { province: 'South Sumatra', population: 8.9 },
  { province: 'Riau', population: 6.9 },
];

// Child stunting prevalence, percent of children under five (SSGI).
export const STUNTING_TREND = [
  { year: 2021, value: 24.4 },
  { year: 2022, value: 21.6 },
  { year: 2023, value: 21.5 },
];

// Adult literacy, percent of people aged 15 and over (BPS, Susenas).
export const LITERACY_TREND = [
  { year: 2020, value: 96.0 },
  { year: 2021, value: 96.4 },
  { year: 2022, value: 96.8 },
  { year: 2023, value: 97.0 },
];

export const KEY_INDICATORS = [
  { name: 'Population', value: '281.6 million', year: 2024, source: SOURCES.population, page: '#/population' },
  { name: 'GDP growth', value: '5.03% a year', year: 2024, source: SOURCES.growth, page: '#/economy' },
  { name: 'GDP, nominal', value: 'US$1.40 trillion', year: 2024, source: SOURCES.imf, page: '#/economy' },
  { name: 'GDP per person', value: 'US$4,980', year: 2024, source: SOURCES.imf, page: '#/economy' },
  { name: 'Inflation', value: '1.57% a year', year: 2024, source: SOURCES.prices, page: '#/economy' },
  { name: 'Unemployment', value: '4.91%', year: 2024, source: SOURCES.labour, page: '#/population' },
  { name: 'Poverty rate', value: '8.57%', year: 2024, source: SOURCES.poverty, page: '#/population' },
  { name: 'Life expectancy', value: '73.9 years', year: 2023, source: SOURCES.worldBank, page: '#/health' },
  { name: 'Infant mortality', value: '21 per 1,000 live births', year: 2023, source: SOURCES.worldBank, page: '#/health' },
  { name: 'Child stunting', value: '21.5%', year: 2023, source: SOURCES.healthSurvey, page: '#/health' },
  { name: 'Adult literacy', value: '97.0%', year: 2023, source: SOURCES.education, page: '#/education' },
  { name: 'Mean years of schooling', value: '9.0 years', year: 2023, source: SOURCES.education, page: '#/education' },
  { name: 'Urban population', value: '58% of people', year: 2024, source: SOURCES.population, page: '#/population' },
  { name: 'Median age', value: '30.1 years', year: 2024, source: SOURCES.population, page: '#/population' },
  { name: 'Community health centres', value: 'About 10,300', year: 2023, source: SOURCES.healthMinistry, page: '#/health' },
];

export const NAV = [
  { hash: '#/', label: 'Overview' },
  { hash: '#/population', label: 'Population' },
  { hash: '#/economy', label: 'Economy' },
  { hash: '#/health', label: 'Health' },
  { hash: '#/education', label: 'Education' },
  { hash: '#/regions', label: 'Regions' },
  { hash: '#/sources', label: 'Sources & methods' },
];
