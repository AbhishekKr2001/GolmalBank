const FD = require('../models/FixedDeposit');

exports.createFD = async (userId, data) => {
  const maturityAmount =
    data.amount +
    (data.amount * data.interestRate * data.tenureMonths) / 100;

  return await FD.create({
    userId,
    ...data,
    maturityAmount
  });
};