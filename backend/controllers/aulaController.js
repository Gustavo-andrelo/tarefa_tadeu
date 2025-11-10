const Aula = require('../models/Aula');


const populateOptions = [
  { path: 'disciplinaId', select: 'nome' },
  { path: 'professorId', select: 'nome' },
  { path: 'laboratorioId', select: 'nome' },
  { path: 'blocos', select: 'inicio fim ordem' },
  { path: 'cursoId', select: 'nome' },
];

// GET /api/aulas (Consultar) 
exports.getAll = async (req, res) => {
  try {
    const aulas = await Aula.find().populate(populateOptions);
    res.status(200).json(aulas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/aulas (Criar Alocação) 
exports.create = async (req, res) => {
  try {
    const { semestre, laboratorioId, professorId, diaSemana, blocos } = req.body;

    const conflitoLab = await Aula.findOne({
      semestre,
      laboratorioId,
      diaSemana,
      blocos: { $in: blocos }, // Verifica se algum bloco do array já existe
    });

    if (conflitoLab) {
      return res.status(409).json({ // 409 Conflict
        msg: 'Conflito de Laboratório (CA01): O laboratório já está em uso neste dia, semestre e bloco(s).' 
      });
    }

    const conflitoProf = await Aula.findOne({
      semestre,
      professorId,
      diaSemana,
      blocos: { $in: blocos },
    });

    if (conflitoProf) {
      return res.status(409).json({ 
        msg: 'Conflito de Professor (CA02): O professor já está alocado em outro laboratório neste dia, semestre e bloco(s).' 
      });
    }

    // Se não houver conflitos, cria a aula
    const novaAula = new Aula(req.body);
    await novaAula.save();
    
    const aulaPopulada = await Aula.findById(novaAula._id).populate(populateOptions);
    res.status(201).json(aulaPopulada);

  } catch (err) {
    res.status(400).json({ error: err.message }); 
  }
};

// PUT /api/aulas/:id (Editar) 
exports.update = async (req, res) => {
  try {
    const aula = await Aula.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate(populateOptions);
    
    if (!aula) return res.status(404).json({ msg: 'Alocação não encontrada.' });
    res.status(200).json(aula);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE /api/aulas/:id (Remover) 
exports.delete = async (req, res) => {
  try {
    const aula = await Aula.findByIdAndDelete(req.params.id);
    if (!aula) return res.status(404).json({ msg: 'Alocação não encontrada.' });
    res.status(200).json({ msg: 'Alocação removida com sucesso.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};