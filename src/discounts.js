/**
 * Customer discount tiers based on customer history
 * In production, this would query a database
 */
const CUSTOMER_DISCOUNTS = {
  'VIP001': 0.15,    // 15% VIP discount
  'VIP002': 0.15,
  'GOLD100': 0.10,   // 10% Gold tier
  'GOLD101': 0.10,
  'SILVER50': 0.05,  // 5% Silver tier
};

function getDiscount(customerId) {
  if (!customerId) {
    return 0;
  }
  return CUSTOMER_DISCOUNTS[customerId] || 0;
}

function isVipCustomer(customerId) {
  return customerId && customerId.startsWith('VIP');
}

module.exports = { getDiscount, isVipCustomer };
