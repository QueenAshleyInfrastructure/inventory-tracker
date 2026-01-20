"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PhysicalProduct_1 = require("./models/PhysicalProduct");
var DigitalProduct_1 = require("./models/DigitalProduct");
var taxCalculator_1 = require("./utils/taxCalculator");
var products = [
    new PhysicalProduct_1.PhysicalProduct("SKU-100", "Laptop", 1200, 2.5),
    new DigitalProduct_1.DigitalProduct("SKU-200", "E-Book", 30, 15)
];
for (var _i = 0, products_1 = products; _i < products_1.length; _i++) {
    var product = products_1[_i];
    console.log(product.displayDetails());
    console.log("Final Price:", (0, taxCalculator_1.calculateTax)(product).toFixed(2));
    console.log("--------------");
}
