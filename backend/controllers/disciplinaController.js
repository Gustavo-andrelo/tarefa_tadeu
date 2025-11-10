const Disciplina = require('../models/Disciplina');
const createCrudController = require('./_crudControllerFactory');
const controller = createCrudController(Disciplina);

// Sobrescrever create para debug
controller.create = async (req, res) => {
  try {
    console.log('Dados recebidos:', req.body);
    const newItem = new Disciplina(req.body);
    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    console.log('Erro ao criar disciplina:', err.message);
    res.status(400).json({ error: err.message });
  }
};

controller.getAll = async (req, res) => {
  try {
    const items = await Disciplina.find()
      .populate('cursoId'); 
    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
module.exports = controller;