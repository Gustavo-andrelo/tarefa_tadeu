const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Conexão com o MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB conectado com sucesso!"))
.catch(err => console.error("Erro ao conectar no MongoDB:", err));

// Rotas de Cadastros (CRUDs)
app.use('/api/instituicoes', require('./routes/instituicaoRoutes'));
app.use('/api/cursos', require('./routes/cursoRoutes'));
app.use('/api/professores', require('./routes/professorRoutes'));
app.use('/api/disciplinas', require('./routes/disciplinaRoutes'));
app.use('/api/laboratorios', require('./routes/laboratorioRoutes'));
app.use('/api/blocos', require('./routes/blocoRoutes'));

// Rotas de Horários (Aulas)
app.use('/api/aulas', require('./routes/aulaRoutes'));

// Inicia o servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});