function cal(units) {
  let bill;

  if (units <= 50) {
    bill = units * 5;
  } else if (units <= 100) {
    bill = 50 * 5 + (units - 50) * 7;
  } else if (units <= 200) {
    bill = 50 * 5 + 50 * 7 + (units - 100) * 10;
  } else {
    bill = 50 * 5 + 50 * 7 + 100 * 10 + (units - 200) * 12;
  }

  return bill;
}

const units = 200;
const bill = cal(units);

console.log(`Units consumed: ${units}`);
console.log(`Total bill: Rs. ${bill}`);