const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

const regiaoRoutes = require('./src/routes/regiaoRoutes');
app.use('/regioes', regiaoRoutes);

const pedidoRoutes = require('./src/routes/pedidoRoutes');
app.use('/pedidos', pedidoRoutes);

const cors = require('cors');
app.use(cors());

// CONEXÃO COM BANCO
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Banco conectado'))
  .catch(err => console.log(err));

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');


  
});