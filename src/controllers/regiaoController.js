const Regiao = require('../models/Regiao');

exports.criar = async (req, res) => {
  const regiao = await Regiao.create(req.body);
  res.json(regiao);
};

exports.listar = async (req, res) => {
  const regioes = await Regiao.find();
  res.json(regioes);
};