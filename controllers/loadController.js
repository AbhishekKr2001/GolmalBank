const loanService = require('../services/loanService');

exports.applyLoan = async (req, res) => {
  const loan = await loanService.applyLoan(req.user.id, req.body);
  res.json(loan);
};