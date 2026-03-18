const mongoose = require('mongoose');

const fdSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  accountId: { type: mongoose.Schema.Types.ObjectId, ref: 'Account' },
  amount: Number,
  interestRate: Number,
  tenureMonths: Number,
  maturityAmount: Number,
  status: { type: String, default: 'ACTIVE' }
}, { timestamps: true });

module.exports = mongoose.model('FixedDeposit', fdSchema);