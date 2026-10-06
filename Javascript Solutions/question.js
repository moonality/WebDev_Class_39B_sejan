function cal(num) {
  const square = num ** 2;
  const cube = num ** 3;
  return { square, cube };
}

const input = 5;
const { square, cube } = cal(input);

console.log(`Number: ${input}`);
console.log(`Square: ${square}`);
console.log(`Cube: ${cube}`);