import React, { useState, useEffect } from 'react';
import { createCrudService } from '../services/api';

const aulaService = createCrudService('/aulas');
const disciplinaService = createCrudService('/disciplinas');
const professorService = createCrudService('/professores');
const laboratorioService = createCrudService('/laboratorios');
const blocoService = createCrudService('/blocos');

function AlocacaoPage() {
  const [aulas, setAulas] = useState([]);
  const [disciplinas, setDisciplinas] = useState([]);
  const [professores, setProfessores] = useState([]);
  const [laboratorios, setLaboratorios] = useState([]);
  const [blocos, setBlocos] = useState([]);
  
  const [formData, setFormData] = useState({
    semestre: '2025.2', 
    disciplinaId: '',
    professorId: '',
    laboratorioId: '',
    diaSemana: 'Segunda',
    blocos: [], 
    cursoId: '', 
  });
  
  const [blocosDoDia, setBlocosDoDia] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const loadData = async () => {
      setDisciplinas((await disciplinaService.getAll()).data);
      setProfessores((await professorService.getAll()).data);
      setLaboratorios((await laboratorioService.getAll()).data);
      setBlocos((await blocoService.getAll()).data); 
      setAulas((await aulaService.getAll()).data); 
    };
    loadData();
  }, []);

  useEffect(() => {
    const blocosFiltrados = blocos
      .filter(b => b.diaSemana === formData.diaSemana)
      .sort((a, b) => a.ordem - b.ordem);
    setBlocosDoDia(blocosFiltrados);
    setFormData(f => ({ ...f, blocos: [] })); 
  }, [formData.diaSemana, blocos]);

  useEffect(() => {
    const disc = disciplinas.find(d => d._id === formData.disciplinaId);
    if (disc) {
      setFormData(f => ({
        ...f,
        professorId: disc.professorId?._id || '', 
        cursoId: disc.cursoId?._id || '',
      }));
    }
  }, [formData.disciplinaId, disciplinas]);

  const handleInputChange = (e) => {
    setErrorMsg('');
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleBlocoChange = (e) => {
    const { value, checked } = e.target;
    let selecionados = [...formData.blocos];
    if (checked) {
      selecionados.push(value);
    } else {
      selecionados = selecionados.filter(id => id !== value);
    }
    setFormData({ ...formData, blocos: selecionados });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (!formData.professorId) {
       setErrorMsg("Professor é obrigatório. (Se a disciplina não tiver, selecione um).");
       return;
    }
    if (formData.blocos.length === 0) {
       setErrorMsg("Selecione pelo menos um bloco de horário.");
       return;
    }
    
    try {
      const res = await aulaService.create(formData);
      setAulas([...aulas, res.data]); 
      alert("Alocação criada com sucesso!");
    } catch (error) {
      if (error.response && error.response.status === 409) {
        setErrorMsg(error.response.data.msg);
      } else {
        setErrorMsg("Erro ao salvar. Verifique os campos.");
      }
      console.error(error);
    }
  };
  
  const handleDelete = async (id) => {
    if (window.confirm("Remover esta alocação?")) {
      await aulaService.delete(id);
      setAulas(aulas.filter(a => a._id !== id));
    }
  };

  return (
    <div role="container">
      <h2>Formulário de Alocação de Horário</h2>
      
      {errorMsg && <p className="error-message">{errorMsg}</p>}
      
      <form onSubmit={handleSubmit}>
        <label>Semestre:</label>
        <input type="text" name="semestre" value={formData.semestre} onChange={handleInputChange} />
        
        <label>Disciplina:</label>
        <select name="disciplinaId" value={formData.disciplinaId} onChange={handleInputChange} required>
          <option value="">Selecione...</option>
          {disciplinas.map(d => (
            <option key={d._id} value={d._id}>{d.nome} ({d.cursoId?.nome})</option>
          ))}
        </select>
        
        <label>Professor:</label>
        <select name="professorId" value={formData.professorId} onChange={handleInputChange} required>
          <option value="">Selecione...</option>
          {professores.map(p => (
            <option key={p._id} value={p._id}>{p.nome}</option>
          ))}
        </select>
        
        <label>Laboratório:</label>
        <select name="laboratorioId" value={formData.laboratorioId} onChange={handleInputChange} required>
          <option value="">Selecione...</option>
          {laboratorios.map(l => (
            <option key={l._id} value={l._id}>{l.nome} (Cap: {l.capacidade})</option>
          ))}
        </select>
        
        <label>Dia da Semana:</label>
        <select name="diaSemana" value={formData.diaSemana} onChange={handleInputChange}>
          <option value="Segunda">Segunda</option>
          <option value="Terça">Terça</option>
          <option value="Quarta">Quarta</option>
          <option value="Quinta">Quinta</option>
          <option value="Sexta">Sexta</option>
          <option value="Sábado">Sábado</option>
        </select>
        
        <label>Blocos:</label>
        <div className="bloco-container">
          {blocosDoDia.length === 0 && <small>Nenhum bloco para este dia.</small>}
          {blocosDoDia.map(b => (
            <div key={b._id}>
              <input 
                type="checkbox" 
                id={b._id} 
                value={b._id} 
                onChange={handleBlocoChange}
                checked={formData.blocos.includes(b._id)}
              />
              <label htmlFor={b._id}>{b.inicio} - {b.fim}</label>
            </div>
          ))}
        </div>

        <div className="form-buttons">
          <button type="submit">Salvar Alocação</button>
        </div>
      </form>
      
      <h3>Alocações Atuais ({aulas.length})</h3>
      <table>
        <thead>
          <tr>
            <th>Sem.</th>
            <th>Disciplina</th>
            <th>Professor</th>
            <th>Lab</th>
            <th>Dia</th>
            <th>Horários</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {aulas.map(a => (
            <tr key={a._id}>
              <td>{a.semestre}</td>
              <td>{a.disciplinaId?.nome}</td>
              <td>{a.professorId?.nome}</td>
              <td>{a.laboratorioId?.nome}</td>
              <td>{a.diaSemana}</td>
              <td>{a.blocos.map(b => `${b.inicio}`).join(', ')}</td>
              <td className="actions">
                <button className="delete" onClick={() => handleDelete(a._id)}>Remover</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default AlocacaoPage;