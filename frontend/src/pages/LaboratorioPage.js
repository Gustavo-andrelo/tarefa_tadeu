import React, { useState, useEffect } from 'react';
import { createCrudService } from '../services/api';

const laboratorioService = createCrudService('/laboratorios');

function LaboratorioPage() {
  const [itens, setItens] = useState([]);
  const [formData, setFormData] = useState({ nome: '', capacidade: '', localizacao: '', status: 'Ativo' });
  const [editId, setEditId] = useState(null);

  useEffect(() => { loadItens(); }, []);

  const loadItens = async () => {
    const res = await laboratorioService.getAll();
    setItens(res.data);
  };

  const resetForm = () => {
    setFormData({ nome: '', capacidade: '', localizacao: '', status: 'Ativo' });
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await laboratorioService.update(editId, formData);
      } else {
        await laboratorioService.create(formData);
      }
      loadItens();
      resetForm();
    } catch (error) { console.error("Erro ao salvar:", error); }
  };

  const handleEdit = (item) => {
    setFormData({
      ...item,
      localizacao: item.localizacao || ''
    });
    setEditId(item._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Tem certeza?")) {
      await laboratorioService.delete(id);
      loadItens();
    }
  };

  return (
    <div role="container">
      <h2>Gerenciamento de Laboratórios</h2>
      <form onSubmit={handleSubmit}>
        <label>Nome/ID:</label>
        <input type="text" value={formData.nome} onChange={(e) => setFormData({ ...formData, nome: e.target.value })} required />
        
        <label>Capacidade:</label>
        <input type="number" value={formData.capacidade} onChange={(e) => setFormData({ ...formData, capacidade: e.target.value })} required />

        <label>Localização (Opcional):</label>
        <input type="text" value={formData.localizacao} onChange={(e) => setFormData({ ...formData, localizacao: e.target.value })} />
        
        <label>Status:</label>
        <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
          <option value="Ativo">Ativo</option>
          <option value="Inativo">Inativo</option>
          <option value="Manutenção">Manutenção</option>
        </select>
        
        <div className="form-buttons">
          <button type="submit">{editId ? 'Atualizar' : 'Salvar'}</button>
          {editId && <button type="button" className="cancel" onClick={resetForm}>Cancelar</button>}
        </div>
      </form>

      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Capacidade</th>
            <th>Localização</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {itens.map((item) => (
            <tr key={item._id}>
              <td>{item.nome}</td>
              <td>{item.capacidade}</td>
              <td>{item.localizacao}</td>
              <td>{item.status}</td>
              <td className="actions">
                <button className="edit" onClick={() => handleEdit(item)}>Editar</button>
                <button className="delete" onClick={() => handleDelete(item._id)}>Deletar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default LaboratorioPage;