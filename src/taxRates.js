/**
 * Tax rates by US state (simplified for demo purposes)
 * In production, this would likely call an external API
 */
const TAX_RATES = {
  'CA': 0.0725,  // California
  'TX': 0.0625,  // Texas
  'NY': 0.08,    // New York
  'FL': 0.06,    // Florida
  'WA': 0.065,   // Washington
  'OR': 0,       // Oregon (no sales tax)
  'MT': 0,       // Montana (no sales tax)
  'NH': 0,       // New Hampshire (no sales tax)
  'DE': 0,       // Delaware (no sales tax)
};

const DEFAULT_RATE = 0.05;

function getTaxRate(stateCode) {
  if (!stateCode || typeof stateCode !== 'string') {
    throw new Error('Invalid state code');
  }
  
  const normalized = stateCode.toUpperCase().trim();
  return TAX_RATES[normalized] ?? DEFAULT_RATE;
}

function getAllRates() {
  return { ...TAX_RATES };
}

module.exports = { getTaxRate, getAllRates, DEFAULT_RATE };
