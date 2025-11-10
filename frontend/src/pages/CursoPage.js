import React, { useState, useEffect } from 'react';
import { createCrudService } from '../services/api';

const cursoService = createCrudService('/cursos');
const instituicaoService = createCrudService('/instituicoes');

function CursoPage() {
  const [cursos, setCursos] = useState([]);
  const [instituicoes, setInstituicoes] = useState([]);
  const [formData, setFormData] = useState({ instituicaoId: '', nome: '', turnos: [], status: 'Ativo' });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadCursos();
    loadInstituicoes();
  }, []);

  const loadCursos = async () => {
    const res = await cursoService.getAll(); 
    setCursos(res.data);
  };
  
  const loadInstituicoes = async () => {
    const res = await instituicaoService.getAll();
    setInstituicoes(res.data);
  };
  
  const resetForm = () => {
    setFormData({ instituicaoId: '', nome: '', turnos: [], status: 'Ativo' });
    setEditId(null);
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await cursoService.update(editId, formData);
      } else {
        await cursoService.create(formData);
      }
      loadCursos();
      resetForm();
    } catch (error) { console.error("Erro ao salvar:", error); }
  };
  
  const handleEdit = (item) => {
    setFormData({
      ...item,
      instituicaoId: item.instituicaoId?._id 
    });
    setEditId(item._id);
  };
  
  const handleDelete = async (id) => {
    if (window.confirm("Tem certeza?")) {
      await cursoService.delete(id);
      loadCursos();
    }
  };

  const handleTurnoChange = (e) => {
    const { options } = e.target;
    const value = [];
    for (let i = 0, l = options.length; i < l; i++) {
      if (options[i].selected) {
        value.push(options[i].value);
      }
    }
    setFormData({ ...formData, turnos: value });
  };

  return (
    <div role="container">
      <h2>Gerenciamento de Cursos</h2>
      <form onSubmit={handleSubmit}>
        <label>Instituição:</label>
        <select value={formData.instituicaoId} onChange={(e) => setFormData({ ...formData, instituicaoId: e.target.value })} required>
          <option value="">Selecione...</option>
          {instituicoes.map(inst => (
            <option key={inst._id} value={inst._id}>{inst.sigla} - {inst.nome}</option>
          ))}
        </select>

        <label>Nome do Curso:</label>
        <input type="text" value={formData.nome} onChange={(e) => setFormData({ ...formData, nome: e.target.value })} required />
        
        <label>Turnos (Segure Ctrl):</label>
        <select multiple={true} value={formData.turnos} onChange={handleTurnoChange} required style={{ height: '80px' }}>
          <option value="Manhã">Manhã</option>
          <option value="Tarde">Tarde</option>
          <option value="Noite">Noite</option>
        </select>
        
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
            <th>Curso</th>
            <th>Instituição</th>
            <th>Turnos</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {cursos.map((item) => (
            <tr key={item._id}>
              <td>{item.nome}</td>
              <td>{item.instituicaoId ? item.instituicaoId.sigla : 'N/A'}</td>
              <td>{item.turnos.join(', ')}</td>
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
export default CursoPage;