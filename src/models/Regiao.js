const mongoose = require('mongoose');

const RegiaoSchema = new mongoose.Schema({
  nome: String,
  preco: Number
});

module.exports = mongoose.model('Regiao', RegiaoSchema);    