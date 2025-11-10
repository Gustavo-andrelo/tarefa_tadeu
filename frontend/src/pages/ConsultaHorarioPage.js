import React, { useState, useEffect } from 'react';
import { createCrudService } from '../services/api';

const aulaService = createCrudService('/aulas');
const blocoService = createCrudService('/blocos');
const laboratorioService = createCrudService('/laboratorios');
const professorService = createCrudService('/professores');
const cursoService = createCrudService('/cursos');

function ConsultaHorarioPage() {
  const [aulas, setAulas] = useState([]);
  const [blocos, setBlocos] = useState([]);
  const [laboratorios, setLaboratorios] = useState([]);
  const [professores, setProfessores] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [filtroLab, setFiltroLab] = useState('');
  const [filtroProf, setFiltroProf] = useState('');
  const [filtroCurso, setFiltroCurso] = useState('');

  const diasSemana = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
  
  useEffect(() => {
    const loadData = async () => {
      setAulas((await aulaService.getAll()).data);
      setLaboratorios((await laboratorioService.getAll()).data);
      setProfessores((await professorService.getAll()).data);
      setCursos((await cursoService.getAll()).data);
      
      const blocosRes = await blocoService.getAll();
      const blocosUnicos = [];
      const vistos = new Set();
      blocosRes.data.sort((a,b) => a.ordem - b.ordem).forEach(b => {
        const chave = `${b.turno}-${b.inicio}-${b.fim}`;
        if (!vistos.has(chave)) {
          blocosUnicos.push(b);
          vistos.add(chave);
        }
      });
      setBlocos(blocosUnicos);
    };
    loadData();
  }, []);

  const aulasFiltradas = aulas.filter(a => {
    if (filtroLab && a.laboratorioId?._id !== filtroLab) return false;
    if (filtroProf && a.professorId?._id !== filtroProf) return false;
    if (filtroCurso && a.cursoId?._id !== filtroCurso) return false;
    return true;
  });

  const findAulas = (dia, bloco) => {
    return aulasFiltradas.filter(a => 
      a.diaSemana === dia && 
      a.blocos.some(b => b.ordem === bloco.ordem)
    );
  };

  return (
    <div role="container">
      <h2>Consulta de Horários (Grade Semanal)</h2>
      
      <form style={{ gridTemplateColumns: '1fr 1fr 1fr', marginBottom: '20px' }}>
        <div>
          <label>Laboratório:</label>
          <select value={filtroLab} onChange={(e) => setFiltroLab(e.target.value)}>
            <option value="">(Todos)</option>
            {laboratorios.map(l => (
              <option key={l._id} value={l._id}>{l.nome}</option>
            ))}
          </select>
        </div>
        <div>
          <label>Professor:</label>
          <select value={filtroProf} onChange={(e) => setFiltroProf(e.target.value)}>
            <option value="">(Todos)</option>
            {professores.map(p => (
              <option key={p._id} value={p._id}>{p.nome}</option>
            ))}
          </select>
        </div>
        <div>
          <label>Curso:</label>
          <select value={filtroCurso} onChange={(e) => setFiltroCurso(e.target.value)}>
            <option value="">(Todos)</option>
            {cursos.map(c => (
              <option key={c._id} value={c._id}>{c.nome}</option>
            ))}
          </select>
        </div>
      </form>
      
      <div className="grid-container">
        <table className="grid-table">
          <thead>
            <tr>
              <th className="grid-th">Horário</th>
              {diasSemana.map(dia => (
                <th key={dia} className="grid-th">{dia}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {blocos.map(bloco => (
              <tr key={bloco._id}>
                <td className="grid-th">
                  {bloco.inicio} <br/> {bloco.fim}
                </td>
                {diasSemana.map(dia => {
                  const aulasDaCelula = findAulas(dia, bloco);
                  return (
                    <td key={dia} className={`grid-td ${aulasDaCelula.length > 0 ? 'cell-ocupado' : ''}`}>
                      {aulasDaCelula.map(aula => (
                        <div key={aula._id} className="cell-content" style={{marginBottom: '5px'}}>
                          <strong>{aula.disciplinaId?.nome}</strong>
                          <br/>
                          <small>Prof: {aula.professorId?.nome}</small>
                          <br/>
                          {/* Se o filtro de lab não estiver ativo, mostra o lab */}
                          {!filtroLab && <small>Lab: {aula.laboratorioId?.nome}</small>}
                        </div>
                      ))}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ConsultaHorarioPage;