# Simple App

## Objective
Create a function that dispatches packages to the correct stack based on
their volume and mass.

## Rules
A package is **bulky** if:
  - Volume ≥ 1,000,000 cm³ OR any dimension ≥ 150 cm
  - A package is **heavy** if Mass ≥ 20 kg

### Dispatch Stacks
- **STANDARD**: Not bulky and not heavy
- **SPECIAL**: Bulky OR heavy
- **REJECTED**: Bulky AND heavy

### Setup
npm install
npm test
