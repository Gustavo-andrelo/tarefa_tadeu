import React, { useState, useEffect } from 'react';
import { createCrudService } from '../services/api';

const disciplinaService = createCrudService('/disciplinas');
const cursoService = createCrudService('/cursos');
const professorService = createCrudService('/professores');

function DisciplinaPage() {
  const [disciplinas, setDisciplinas] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [professores, setProfessores] = useState([]);
  
  const [formData, setFormData] = useState({ codigo: '', cursoId: '', professorId: '', nome: '', cargaHoraria: '', status: 'Ativa' });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadDisciplinas();
    loadCursos();
    loadProfessores();
  }, []);

  const loadDisciplinas = async () => {
    const res = await disciplinaService.getAll();
    setDisciplinas(res.data);
  };
  const loadCursos = async () => {
    const res = await cursoService.getAll();
    setCursos(res.data);
  };
  const loadProfessores = async () => {
    const res = await professorService.getAll();
    setProfessores(res.data);
  };
  
  const resetForm = () => {
    setFormData({ codigo: '', cursoId: '', professorId: '', nome: '', cargaHoraria: '', status: 'Ativa' });
    setEditId(null);
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const dataToSend = {
      codigo: formData.codigo, 
      nome: formData.nome,
      status: formData.status,
      cursoId: formData.cursoId,
      professorId: formData.professorId || null,
      cargaHoraria: formData.cargaHoraria === '' ? null : Number(formData.cargaHoraria)
    };
    
    try {
      if (editId) {
        await disciplinaService.update(editId, dataToSend);
      } else {
        await disciplinaService.create(dataToSend);
      }
      loadDisciplinas();
      resetForm();
    } catch (error) { 
      console.error("Erro ao salvar:", error); 
      if (error.response && error.response.data.error) {
        const errorMsg = error.response.data.error.message || error.response.data.error;
        alert("Erro de validação: " + errorMsg);
      }
    }
  };
  
  const handleEdit = (item) => {
    setFormData({
      codigo: item.codigo || '', 
      nome: item.nome || '',
      status: item.status || 'Ativa',
      cargaHoraria: item.cargaHoraria || '', 
      cursoId: item.cursoId?._id || '',
      professorId: item.professorId?._id || '',
    });
    setEditId(item._id);
  };
  
  const handleDelete = async (id) => {
    if (window.confirm("Tem certeza?")) {
      await disciplinaService.delete(id);
      loadDisciplinas();
    }
  };

  return (
    <div role="container">
      <h2>Gerenciamento de Disciplinas</h2>
      <form onSubmit={handleSubmit}>
        
        <label>Código:</label>
        <input 
          type="text" 
          value={formData.codigo} 
          onChange={(e) => setFormData({ ...formData, codigo: e.target.value })} 
          required 
        />
      
        <label>Curso:</label>
        <select value={formData.cursoId} onChange={(e) => setFormData({ ...formData, cursoId: e.target.value })} required>
          <option value="">Selecione...</option>
          {cursos.map(c => (
            <option key={c._id} value={c._id}>{c.nome} ({c.instituicaoId?.sigla})</option>
          ))}
        </select>
        
        <label>Professor (Opcional):</label>
        <select value={formData.professorId} onChange={(e) => setFormData({ ...formData, professorId: e.target.value })}>
          <option value="">Selecione...</option>
          {professores.map(p => (
            <option key={p._id} value={p._id}>{p.nome}</option>
          ))}
        </select>
        
        <label>Nome da Disciplina:</label>
        <input type="text" value={formData.nome} onChange={(e) => setFormData({ ...formData, nome: e.target.value })} required />
        
        <label>Carga Horária:</label>
        <input 
          type="number" 
          value={formData.cargaHoraria} 
          onChange={(e) => setFormData({ ...formData, cargaHoraria: e.target.value })} 
          required 
          min="1"
        />
        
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
            <th>Código</th>
            <th>Disciplina</th>
            <th>Curso</th>
            <th>Professor</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {disciplinas.map((item) => (
            <tr key={item._id}>
              <td>{item.codigo}</td> 
              <td>{item.nome} (CH: {item.cargaHoraria}h)</td>
              <td>{item.cursoId?.nome}</td>
              <td>{item.professorId?.nome || '(Nenhum)'}</td>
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
export default DisciplinaPage;