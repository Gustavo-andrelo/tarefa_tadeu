// Este factory cria as 5 funções CRUD padrão para qualquer modelo
const createCrudController = (Model) => ({
  // Criar
  create: async (req, res) => {
    try {
      const newItem = new Model(req.body);
      await newItem.save();
      res.status(201).json(newItem);
    } catch (err) {
      res.status(400).json({ error: err.message }); 
    }
  },
  // Ler Todos
  getAll: async (req, res) => {
    try {
      const items = await Model.find();
      res.status(200).json(items);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  // Ler Um
  getById: async (req, res) => {
    try {
      const item = await Model.findById(req.params.id);
      if (!item) return res.status(404).json({ msg: 'Item não encontrado.' });
      res.status(200).json(item);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  // Atualizar
  update: async (req, res) => {
    try {
      const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!item) return res.status(404).json({ msg: 'Item não encontrado.' });
      res.status(200).json(item);
    } catch (err) {
      res.status(400).json({ error: err.message }); 
    }
  },
  // Deletar
  delete: async (req, res) => {
    try {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) return res.status(404).json({ msg: 'Item não encontrado.' });
      res.status(200).json({ msg: 'Item deletado com sucesso.' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
});

module.exports = createCrudController;