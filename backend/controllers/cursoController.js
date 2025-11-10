const Curso = require('../models/Curso');
const createCrudController = require('./_crudControllerFactory');
const controller = createCrudController(Curso);

controller.getAll = async (req, res) => {
  try {
    const items = await Curso.find().populate('instituicaoId'); 
    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
module.exports = controller;