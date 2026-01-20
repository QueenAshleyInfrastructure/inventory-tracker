"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const PhysicalProduct_1 = require("./models/PhysicalProduct");
const DigitalProduct_1 = require("./models/DigitalProduct");
const taxCalculator_1 = require("./utils/taxCalculator");
const products = [
    new PhysicalProduct_1.PhysicalProduct("SKU-100", "Laptop", 1200, 2.5),
    new DigitalProduct_1.DigitalProduct("SKU-200", "E-Book", 30, 15)
];
for (const product of products) {
    console.log(product.displayDetails());
    console.log("Final Price:", (0, taxCalculator_1.calculateTax)(product).toFixed(2));
    console.log("--------------");
}
