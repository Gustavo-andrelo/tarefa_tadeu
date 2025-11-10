import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';

import AlocacaoPage from './pages/AlocacaoPage';
import ConsultaHorarioPage from './pages/ConsultaHorarioPage';
import LaboratorioPage from './pages/LaboratorioPage';
import ProfessorPage from './pages/ProfessorPage';
import InstituicaoPage from './pages/InstituicaoPage';
import BlocoPage from './pages/BlocoPage';
import CursoPage from './pages/CursoPage';
import DisciplinaPage from './pages/DisciplinaPage';

function App() {
  return (
    <Router>
      <nav>
        <NavLink to="/">Alocar Aulas</NavLink>
        <NavLink to="/consulta">Consultar Grade</NavLink>
        <NavLink to="/laboratorios">Laboratórios</NavLink>
        <NavLink to="/professores">Professores</NavLink>
        <NavLink to="/disciplinas">Disciplinas</NavLink>
        <NavLink to="/cursos">Cursos</NavLink>
        <NavLink to="/instituicoes">Instituições</NavLink>
        <NavLink to="/blocos">Blocos</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<AlocacaoPage />} />
        <Route path="/consulta" element={<ConsultaHorarioPage />} /> 
        <Route path="/laboratorios" element={<LaboratorioPage />} />
        <Route path="/professores" element={<ProfessorPage />} />
        <Route path="/disciplinas" element={<DisciplinaPage />} />
        <Route path="/cursos" element={<CursoPage />} />
        <Route path="/instituicoes" element={<InstituicaoPage />} />
        <Route path="/blocos" element={<BlocoPage />} />
      </Routes>
    </Router>
  );
}

export default App;