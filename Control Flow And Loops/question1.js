let purchaseAmount = 120;
let finalPrice;

if (purchaseAmount >= 100) {
  finalPrice = purchaseAmount * 0.80;   // 20% off
} else if (purchaseAmount >= 50) {
  finalPrice = purchaseAmount * 0.90;   // 10% off
} else {
  finalPrice = purchaseAmount;          // no discount
}

console.log("Final price:", finalPrice);