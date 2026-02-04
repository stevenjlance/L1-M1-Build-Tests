const { getTaxRate } = require('./taxRates');
const { getDiscount } = require('./discounts');

/**
 * Represents a shopping cart with tax and discount calculations
 */
class Cart {
  constructor(customerState, customerId = null) {
    this.items = [];
    this.customerState = customerState;
    this.customerId = customerId;
  }

  addItem(item) {
    if (!item.name || typeof item.price !== 'number' || typeof item.quantity !== 'number') {
      throw new Error('Invalid item: must have name, price, and quantity');
    }
    if (item.price < 0 || item.quantity < 0) {
      throw new Error('Price and quantity must be non-negative');
    }
    
    const existingItem = this.items.find(i => i.name === item.name);
    if (existingItem) {
      existingItem.quantity += item.quantity;
    } else {
      this.items.push({ ...item });
    }
  }

  removeItem(itemName) {
    const index = this.items.findIndex(i => i.name === itemName);
    if (index === -1) {
      throw new Error(`Item "${itemName}" not found in cart`);
    }
    this.items.splice(index, 1);
  }

  getSubtotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  calculateTotal() {
    const subtotal = this.getSubtotal();
    
    if (subtotal === 0) {
      return { subtotal: 0, discount: 0, tax: 0, total: 0 };
    }

    // Apply customer discount if applicable
    const discountPercent = this.customerId ? getDiscount(this.customerId) : 0;
    const discountAmount = subtotal * discountPercent;
    const afterDiscount = subtotal - discountAmount;

    // Apply state tax
    const taxRate = getTaxRate(this.customerState);
    const taxAmount = afterDiscount * taxRate;

    return {
      subtotal: round(subtotal),
      discount: round(discountAmount),
      tax: round(taxAmount),
      total: round(afterDiscount + taxAmount)
    };
  }

  clear() {
    this.items = [];
  }
}

function round(num) {
  return Math.round(num * 100) / 100;
}

module.exports = { Cart };
