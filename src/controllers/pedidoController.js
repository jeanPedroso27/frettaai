console.log("Controller carregado");

const Pedido = require('../models/Pedido');
const Regiao = require('../models/Regiao');

// CRIAR PEDIDO
exports.criar = async (req, res) => {
  try {
    const { cliente, telefone, origem, destino, regiao, data } = req.body;

    const regiaoEncontrada = await Regiao.findOne({ nome: regiao });

    if (!regiaoEncontrada) {
      return res.status(400).json({ erro: 'Região não encontrada' });
    }

    const pedido = await Pedido.create({
      cliente,
      telefone,
      origem,
      destino,
      regiao,
      valor: regiaoEncontrada.preco,
      data
    });

    res.json(pedido);
  } catch (err) {
    res.status(500).json(err);
  }
};

// LISTAR TODOS
exports.listar = async (req, res) => {
  const pedidos = await Pedido.find();
  res.json(pedidos);
};

// LISTAR POR DATA ✅ (AGORA FORA DA FUNÇÃO)
exports.listarPorData = async (req, res) => {
  try {
    const { data } = req.params;

    const pedidos = await Pedido.find({ data });

    res.json(pedidos);
  } catch (err) {
    res.status(500).json(err);
  }
};

// ATUALIZAR STATUS ✅
exports.atualizarStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const pedido = await Pedido.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.json(pedido);
  } catch (err) {
    res.status(500).json(err);
  }
  exports.atualizarStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const pedido = await Pedido.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.json(pedido);
  } catch (err) {
    res.status(500).json(err);
  }
};
};