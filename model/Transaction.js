const mongoose = require('mongoose');
const TransactionSchema = new mongoose.Schema({
    transactionId: {
        type: string,
        required: true,
        unique: true
    },
    from: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'account',
        required: true
    },
    to: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'account',
        required: true
    },
    amount: {
        type: Number,
        required: true,
        default: 0
    },
    timestamps: true});
module.exports = mongoose.model('Transaction', TransactionSchema);