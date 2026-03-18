const Account = require('../models/Account');
const Transaction = require('../models/Transaction');
const { v4: uuidv4 } = require('uuid');

exports.deposit = async (accountId, amount) => {
  const acc = await Account.findById(accountId);
  acc.balance += amount;
  await acc.save();

  return await Transaction.create({
    transactionId: uuidv4(),
    toAccountId: accountId,
    type: 'DEPOSIT',
    amount
  });
};

exports.withdraw = async (accountId, amount) => {
  const acc = await Account.findById(accountId);

  if (acc.balance < amount) throw new Error('Insufficient funds');

  acc.balance -= amount;
  await acc.save();

  return await Transaction.create({
    transactionId: uuidv4(),
    fromAccountId: accountId,
    type: 'WITHDRAW',
    amount
  });
};

exports.transfer = async (fromId, toId, amount) => {
  const from = await Account.findById(fromId);
  const to = await Account.findById(toId);

  if (from.balance < amount) throw new Error('Insufficient funds');

  from.balance -= amount;
  to.balance += amount;

  await from.save();
  await to.save();

  return await Transaction.create({
    transactionId: uuidv4(),
    fromAccountId: fromId,
    toAccountId: toId,
    type: 'TRANSFER',
    amount
  });
};