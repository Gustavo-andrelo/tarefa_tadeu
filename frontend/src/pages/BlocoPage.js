import React, { useState, useEffect } from 'react';
import { createCrudService } from '../services/api';

const blocoService = createCrudService('/blocos');

function BlocoPage() {
  const [itens, setItens] = useState([]);
  const [formData, setFormData] = useState({ turno: 'Manhã', diaSemana: 'Segunda', inicio: '', fim: '', ordem: 1 });
  const [editId, setEditId] = useState(null);

  useEffect(() => { loadItens(); }, []);

  const loadItens = async () => {
    const res = await blocoService.getAll();
    res.data.sort((a, b) => a.ordem - b.ordem || a.diaSemana.localeCompare(b.diaSemana) || a.turno.localeCompare(b.turno));
    setItens(res.data);
  };

  const resetForm = () => {
    setFormData({ turno: 'Manhã', diaSemana: 'Segunda', inicio: '', fim: '', ordem: 1 });
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await blocoService.update(editId, formData);
      } else {
        await blocoService.create(formData);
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
      await blocoService.delete(id);
      loadItens();
    }
  };

  return (
    <div role="container">
      <h2>Gerenciamento de Blocos de Horário</h2>
      <form onSubmit={handleSubmit}>
        <label>Turno:</label>
        <select value={formData.turno} onChange={(e) => setFormData({ ...formData, turno: e.target.value })}>
          <option value="Manhã">Manhã</option>
          <option value="Tarde">Tarde</option>
          <option value="Noite">Noite</option>
        </select>
        
        <label>Dia da Semana:</label>
        <select value={formData.diaSemana} onChange={(e) => setFormData({ ...formData, diaSemana: e.target.value })}>
            <option value="Segunda">Segunda</option>
            <option value="Terça">Terça</option>
            <option value="Quarta">Quarta</option>
            <option value="Quinta">Quinta</option>
            <option value="Sexta">Sexta</option>
            <option value="Sábado">Sábado</option>
        </select>
        
        <label>Início (HH:mm):</label>
        <input type="text" value={formData.inicio} onChange={(e) => setFormData({ ...formData, inicio: e.target.value })} required />
        
        <label>Fim (HH:mm):</label>
        <input type="text" value={formData.fim} onChange={(e) => setFormData({ ...formData, fim: e.target.value })} required />
        
        <label>Ordem (ex: 1):</label>
        <input type="number" value={formData.ordem} onChange={(e) => setFormData({ ...formData, ordem: e.target.value })} required />
        
        <div className="form-buttons">
          <button type="submit">{editId ? 'Atualizar' : 'Salvar'}</button>
          {editId && <button type="button" className="cancel" onClick={resetForm}>Cancelar</button>}
        </div>
      </form>

      <table>
        <thead>
          <tr>
            <th>Ordem</th>
            <th>Turno</th>
            <th>Dia da Semana</th>
            <th>Início</th>
            <th>Fim</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {itens.map((item) => (
            <tr key={item._id}>
              <td>{item.ordem}</td>
              <td>{item.turno}</td>
              <td>{item.diaSemana}</td>
              <td>{item.inicio}</td>
              <td>{item.fim}</td>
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
export default BlocoPage;