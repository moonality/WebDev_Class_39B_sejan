function getage(age) {
  if (age < 13) {
    return "Child";
  } else if (age <= 19) {
    return "Teenager";
  } else if (age <= 59) {
    return "Adult";
  } else {
    return "Senior Citizen";
  }
}

const age = 22;
console.log(`Age: ${age}`);
console.log(`Category: ${getage(age)}`);