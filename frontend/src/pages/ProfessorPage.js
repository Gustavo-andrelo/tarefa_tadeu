import React, { useState, useEffect } from 'react';
import { createCrudService } from '../services/api';

const professorService = createCrudService('/professores');

function ProfessorPage() {
  const [itens, setItens] = useState([]);
  const [formData, setFormData] = useState({ nome: '', email: '', telefone: '', status: 'Ativo' });
  const [editId, setEditId] = useState(null);

  useEffect(() => { loadItens(); }, []);

  const loadItens = async () => {
    const res = await professorService.getAll();
    setItens(res.data);
  };

  const resetForm = () => {
    setFormData({ nome: '', email: '', telefone: '', status: 'Ativo' });
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await professorService.update(editId, formData);
      } else {
        await professorService.create(formData);
      }
      loadItens();
      resetForm();
    } catch (error) { console.error("Erro ao salvar:", error); }
  };

  const handleEdit = (item) => {
    setFormData(item);
    setEditId(item._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Tem certeza?")) {
      await professorService.delete(id);
      loadItens();
    }
  };

  return (
    <div role="container">
      <h2>Gerenciamento de Professores</h2>
      <form onSubmit={handleSubmit}>
        <label>Nome:</label>
        <input type="text" value={formData.nome} onChange={(e) => setFormData({ ...formData, nome: e.target.value })} required />
        
        <label>E-mail:</label>
        <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />

        <label>Telefone (Opcional):</label>
        <input type="text" value={formData.telefone} onChange={(e) => setFormData({ ...formData, telefone: e.target.value })} />
        
        <label>Status:</label>
        <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
          <option value="Ativo">Ativo</option>
          <option value="Inativo">Inativo</option>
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
            <th>E-mail</th>
            <th>Telefone</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {itens.map((item) => (
            <tr key={item._id}>
              <td>{item.nome}</td>
              <td>{item.email}</td>
              <td>{item.telefone}</td>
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
export default ProfessorPage;