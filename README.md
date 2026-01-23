# Inventory Tracker (TypeScript OOP Lab)

## Overview

This project is a simple inventory tracking system built with **TypeScript** using **object-oriented programming** principles.
It demonstrates inheritance, encapsulation, abstraction, and polymorphism while managing physical and digital products with different tax rules.

---

## Features

- Base `Product` class with shared properties and methods
- `PhysicalProduct` subclass with tax calculation and weight handling
- `DigitalProduct` subclass with no tax and file size handling
- Modular folder structure for scalability
- Utility module for tax calculation
- Polymorphic behavior when processing products

---

## Project Structure

```
inventory-tracker/
├── src/
│   ├── models/
│   │   ├── Product.ts
│   │   ├── PhysicalProduct.ts
│   │   └── DigitalProduct.ts
│   ├── utils/
│   │   └── taxCalculator.ts
│   └── main.ts
├── dist/
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

---

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Compile TypeScript

```bash
npx tsc
```

### 3. Run the program

```bash
node dist/main.js
```

---

## Sample Output

```
SKU-100 - Laptop: $1200.00
Final Price: 1320.00
----------------
SKU-200 - E-Book: $30.00
Final Price: 30.00
----------------
```

---

## Critical Thinking

### 1. How does TypeScript enforce type safety in this object-oriented program?

TypeScript enforces type safety by requiring explicit type annotations for properties, constructor parameters, and method return values. Classes define strict contracts for valid data, allowing errors to be caught during compilation rather than at runtime.

---

### 2. How did inheritance reduce code duplication for `PhysicalProduct` and `DigitalProduct`?

Inheritance allows both subclasses to reuse shared properties and methods from the base `Product` class. Only product-specific behavior (such as tax logic or size attributes) is implemented in each subclass, reducing repetition and improving maintainability.

---

### 3. What are the benefits of using encapsulation and access modifiers (`public`, `private`, `protected`) in this context?

Encapsulation protects internal data and logic from unintended modification. Access modifiers ensure that:

- `public` members are accessible where needed
- `protected` members are shared safely with subclasses
- `private` members remain internal to the class
  This results in safer, more predictable code.

---

### 4. How would polymorphism support adding a new product type like `SubscriptionProduct`?

Polymorphism allows new product types to extend the `Product` base class and override shared methods such as `getPriceWithTax()`. The main program can treat all products uniformly while each product handles its own pricing logic, making extensions easy without modifying existing code.

---

## Technologies Used

- TypeScript
- Node.js
- Object-Oriented Programming
- Git & GitHub

---

## Author

**Queen Ashley** 👑
TypeScript OOP Lab — Inventory Tracker
