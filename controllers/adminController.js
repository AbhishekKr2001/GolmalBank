const Loan = require('../models/Loan');
const User = require('../models/User');

exports.approveLoan = async (req, res) => {
  const loan = await Loan.findById(req.params.id);
  loan.status = 'APPROVED';
  await loan.save();

  res.json(loan);
};

exports.rejectLoan = async (req, res) => {
  const loan = await Loan.findById(req.params.id);
  loan.status = 'REJECTED';
  await loan.save();

  res.json(loan);
};

exports.deactivateUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  user.isActive = false;
  await user.save();

  res.json(user);
};