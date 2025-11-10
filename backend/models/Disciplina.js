const mongoose = require('mongoose');

const DisciplinaSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  codigo: { type: String, required: true, unique: true },
  cargaHoraria: { type: Number, required: true },
  cursoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Curso', required: true },
  status: { type: String, required: true, default: 'Ativo' },
}, { timestamps: true });

module.exports = mongoose.model('Disciplina', DisciplinaSchema);