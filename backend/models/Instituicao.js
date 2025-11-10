const mongoose = require('mongoose');
const InstituicaoSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  sigla: { type: String, required: true },
  cnpj: { type: String }, 
  endereco: { type: String },
  status: { type: String, required: true, default: 'Ativa' },
}, { timestamps: true });
module.exports = mongoose.model('Instituicao', InstituicaoSchema);