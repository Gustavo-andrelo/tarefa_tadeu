import React, { useState, useEffect } from 'react';
import { createCrudService } from '../services/api';

const instituicaoService = createCrudService('/instituicoes');

function InstituicaoPage() {
  const [itens, setItens] = useState([]);
  const [formData, setFormData] = useState({ nome: '', sigla: '', cnpj: '', endereco: '', status: 'Ativa' });
  const [editId, setEditId] = useState(null);

  useEffect(() => { loadItens(); }, []);

  const loadItens = async () => {
    const res = await instituicaoService.getAll();
    setItens(res.data);
  };

  const resetForm = () => {
    setFormData({ nome: '', sigla: '', cnpj: '', endereco: '', status: 'Ativa' });
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await instituicaoService.update(editId, formData);
      } else {
        await instituicaoService.create(formData);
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
      await instituicaoService.delete(id);
      loadItens();
    }
  };

  return (
    <div role="container">
      <h2>Gerenciamento de Instituições</h2>
      <form onSubmit={handleSubmit}>
        <label>Nome:</label>
        <input type="text" value={formData.nome} onChange={(e) => setFormData({ ...formData, nome: e.target.value })} required />
        
        <label>Sigla:</label>
        <input type="text" value={formData.sigla} onChange={(e) => setFormData({ ...formData, sigla: e.target.value })} required />

        <label>CNPJ (Opcional):</label>
        <input type="text" value={formData.cnpj} onChange={(e) => setFormData({ ...formData, cnpj: e.target.value })} />
        
        <label>Endereço (Opcional):</label>
        <input type="text" value={formData.endereco} onChange={(e) => setFormData({ ...formData, endereco: e.target.value })} />
        
        <label>Status:</label>
        <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
          <option value="Ativa">Ativa</option>
          <option value="Inativa">Inativa</option>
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
            <th>Sigla</th>
            <th>CNPJ</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {itens.map((item) => (
            <tr key={item._id}>
              <td>{item.nome}</td>
              <td>{item.sigla}</td>
              <td>{item.cnpj}</td>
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
export default InstituicaoPage;