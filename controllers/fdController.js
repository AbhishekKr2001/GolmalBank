const service = require('../services/fdService');

exports.createFD = async (req, res) => {
  const data = await service.createFD(req.user.id, req.body);
  res.json(data);
};