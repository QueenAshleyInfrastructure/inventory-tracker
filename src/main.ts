import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";
import { calculateTax } from "./utils/taxCalculator";

const products = [
  new PhysicalProduct("SKU-100", "Laptop", 1200, 2.5),
  new DigitalProduct("SKU-200", "E-Book", 30, 15)
];

for (const product of products) {
  console.log(product.displayDetails());
  console.log("Final Price:", calculateTax(product).toFixed(2));
  console.log("--------------");
}
