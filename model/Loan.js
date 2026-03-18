const mongoose = require('mongoose');
const LoanSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    accountId: { type: mongoose.Schema.Types.ObjectId, ref: 'Account' },
    loanAmount: Number,
    interestRate: Number,
    tenureMonths: Number,
    emi: Number,
    status: { type: String, default: 'PENDING' }
});
module.exports = mongoose.model('Loan', LoanSchema);