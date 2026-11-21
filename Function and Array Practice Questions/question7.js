const validateWithdrawal = (amount, balance) => {
  const fee = 25;
  if (amount <= 0) return "Invalid amount";
  if (amount % 500 !== 0) return "Amount must be a multiple of 500";
  if (amount + fee > balance) return "Insufficient balance";
  return "valid";
};

const withdrawMoney = (amount, balance, callback) => {
  const fee = 25;
  const result = callback(amount, balance);

  console.log(`Account Balance: Rs. ${balance}`);
  console.log(`Withdrawal Amount: Rs. ${amount}`);

  if (result === "valid") {
    const newBalance = balance - amount - fee;
    console.log("Withdrawal Successful!");
    console.log(`Transaction Fee: Rs. ${fee}`);
    console.log(`Remaining Balance: Rs. ${newBalance}`);
    return newBalance;
  } else {
    console.log(`Withdrawal Failed: ${result}`);
    console.log(`Remaining Balance: Rs. ${balance}`);
    return balance;
  }
};

withdrawMoney(3000, 10000, validateWithdrawal);
withdrawMoney(2750, 10000, validateWithdrawal);