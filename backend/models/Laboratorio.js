const mongoose = require('mongoose');
const LaboratorioSchema = new mongoose.Schema({
  nome: { type: String, required: true }, 
  capacidade: { type: Number, required: true },
  localizacao: { type: String }, 
  status: { type: String, required: true, default: 'Ativo' },
}, { timestamps: true });
module.exports = mongoose.model('Laboratorio', LaboratorioSchema);