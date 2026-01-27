# Inventory Tracker (TypeScript OOP Lab)

## Overview

This project is a simple inventory tracking system built with **TypeScript** using **object-oriented programming (OOP)** principles.
It demonstrates how to design a modular, scalable application that manages different product types while enforcing type safety.

The system supports both **physical** and **digital** products, applies tax rules based on product type, and uses inheritance and polymorphism to reduce duplication and improve maintainability.

---

## Features

- TypeScript with strict type annotations
- Object-Oriented Programming:
  - Inheritance
  - Encapsulation
  - Abstraction
  - Polymorphism

- Base `Product` class with shared behavior
- `PhysicalProduct` subclass with tax calculation
- `DigitalProduct` subclass with no tax
- Utility module for tax calculation
- Modular folder structure for scalability

---

## Project Structure

```
src/
├── models/
│   ├── Product.ts
│   ├── PhysicalProduct.ts
│   └── DigitalProduct.ts
├── utils/
│   └── taxCalculator.ts
└── main.ts
```

---

## How to Run the Project

1. Install dependencies:

   ```
   npm install
   ```

2. Compile the TypeScript code:

   ```
   npx tsc
   ```

3. Run the compiled JavaScript:

   ```
   node dist/main.js
   ```

---

## Learning Objectives Demonstrated

- Using TypeScript classes and access modifiers
- Applying inheritance to share behavior across classes
- Leveraging polymorphism to handle different product types uniformly
- Separating concerns using modules and a clean folder structure
- Improving maintainability and readability through OOP design

---

## Notes

- Compiled files (`dist/`) and dependencies (`node_modules/`) are intentionally excluded from version control.
- The focus of this lab is on clean TypeScript source code and object-oriented design.

---
