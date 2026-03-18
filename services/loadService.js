const Loan = require('../models/Loan');

const calculateEMI = (P, r, n) => {
  r = r / (12 * 100);
  return (P * r * Math.pow(1 + r, n)) /
         (Math.pow(1 + r, n) - 1);
};

exports.applyLoan = async (userId, data) => {
  const emi = calculateEMI(
    data.loanAmount,
    data.interestRate,
    data.tenureMonths
  );

  return await Loan.create({
    userId,
    ...data,
    emi
  });
};