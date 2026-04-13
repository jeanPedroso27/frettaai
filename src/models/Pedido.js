const mongoose = require('mongoose');

const PedidoSchema = new mongoose.Schema({
  cliente: String,
  telefone: String,
  origem: String,
  destino: String,
  regiao: String,
  valor: Number,
  data: String,
  status: {
    type: String,
    default: 'pendente'
  }
});

module.exports = mongoose.model('Pedido', PedidoSchema);