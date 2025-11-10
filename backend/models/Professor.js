const mongoose = require('mongoose');
const ProfessorSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true }, // e-mail institucional [cite: 7]
  telefone: { type: String }, // opcional [cite: 7]
  status: { type: String, required: true, default: 'Ativo' },
}, { timestamps: true });
module.exports = mongoose.model('Professor', ProfessorSchema);