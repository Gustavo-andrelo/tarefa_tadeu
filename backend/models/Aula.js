const mongoose = require('mongoose');
const { Schema } = mongoose;
const AulaSchema = new mongoose.Schema({
  semestre: { type: String, required: true },
  disciplinaId: { type: Schema.Types.ObjectId, ref: 'Disciplina', required: true },
  professorId: { type: Schema.Types.ObjectId, ref: 'Professor', required: true },
  laboratorioId: { type: Schema.Types.ObjectId, ref: 'Laboratorio', required: true },
  diaSemana: { type: String, required: true },
  blocos: [{ type: Schema.Types.ObjectId, ref: 'Bloco' }], 
  cursoId: { type: Schema.Types.ObjectId, ref: 'Curso', required: true }, 
  dataInicio: { type: Date },
  dataFim: { type: Date },
}, { timestamps: true });
module.exports = mongoose.model('Aula', AulaSchema);