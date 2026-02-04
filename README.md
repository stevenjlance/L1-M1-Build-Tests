# Claude Code Starter Repository

This repository is used for Lesson 1 of the Claude Code Learning Path.

## Setup

```bash
npm install
```

## Running Tests

```bash
npm test
```

## Project Structure

```
src/
  cart.js       # Shopping cart with tax and discount calculations
  taxRates.js   # State tax rate lookups
  discounts.js  # Customer discount tier lookups
tests/
  (empty - you will add tests here)
```

## Your Task

Add unit tests for the `Cart` class in `src/cart.js`.

The `calculateTotal()` method should handle:
- Empty carts
- Single items
- Multiple items
- Customer discounts (when customerId is provided)
- State tax calculations
- Proper rounding to 2 decimal places

Good luck!
