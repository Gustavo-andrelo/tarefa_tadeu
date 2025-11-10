const mongoose = require('mongoose');
const { Schema } = mongoose;
const CursoSchema = new mongoose.Schema({
  instituicaoId: { type: Schema.Types.ObjectId, ref: 'Instituicao', required: true },
  nome: { type: String, required: true },
  turnos: { type: [String], required: true }, 
  status: { type: String, required: true, default: 'Ativo' },
}, { timestamps: true });
module.exports = mongoose.model('Curso', CursoSchema);