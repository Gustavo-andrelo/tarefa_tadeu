const mongoose = require('mongoose');
const BlocoSchema = new mongoose.Schema({
  turno: { type: String, required: true },
  diaSemana: { type: String, required: true },
  inicio: { type: String, required: true },
  fim: { type: String, required: true },
  ordem: { type: Number, required: true }, 
}, { timestamps: true });
module.exports = mongoose.model('Bloco', BlocoSchema);