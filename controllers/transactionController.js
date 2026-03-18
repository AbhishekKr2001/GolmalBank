const service = require('../services/transactionService');

exports.deposit = async (req, res) => {
  try {
    const data = await service.deposit(req.body.accountId, req.body.amount);
    res.json(data);
  } catch (e) {
    res.status(400).json({ msg: e.message });
  }
};

exports.withdraw = async (req, res) => {
  try {
    const data = await service.withdraw(req.body.accountId, req.body.amount);
    res.json(data);
  } catch (e) {
    res.status(400).json({ msg: e.message });
  }
};

exports.transfer = async (req, res) => {
  try {
    const data = await service.transfer(
      req.body.fromId,
      req.body.toId,
      req.body.amount
    );
    res.json(data);
  } catch (e) {
    res.status(400).json({ msg: e.message });
  }
};