# Sistema de Reserva de Laboratórios de Informática

Sistema web básico (MVP) para cadastro e gerenciamento de horários de aulas em laboratórios de informática. O projeto foi desenvolvido seguindo um documento de requisitos e utiliza uma stack moderna baseada em JavaScript.

   Este projeto utiliza a seguinte stack:

*    **Backend:** Node.js (com Express) 
*    **Frontend:** React JS 
*    **Banco de Dados:** MongoDB (com Mongoose) 
*    **Comunicação:** API REST
* **Chamadas HTTP:** Axios (no frontend)

## Funcionalidades Implementadas

### 1. Módulo de Alocação de Aulas (RF02, RF04)
A funcionalidade principal do sistema.

*    **Criação de Aulas:** Um formulário dedicado permite alocar uma disciplina a um laboratório, professor, dia e conjunto de blocos de horário.
*    **Validação de Conflitos:** O backend impede automaticamente a criação de alocações que gerem conflitos, tanto para o **laboratório** (se já estiver em uso) quanto para o **professor** (se ele já estiver em outra sala no mesmo horário).
*    **Edição e Remoção:** O sistema permite editar e remover alocações de aulas existentes.

### 2. Gerenciamento de Cadastros (RF01)
   O sistema possui módulos de CRUD (Criar, Ler, Atualizar, Deletar) completos para todas as entidades de base do sistema:

*    **Instituições:** Cadastro de nome, sigla, CNPJ, etc.
*    **Cursos:** Cadastro de cursos vinculados a uma instituição.
*    **Professores:** Cadastro de nome, e-mail institucional, etc.
*    **Disciplinas:** Cadastro de disciplinas vinculadas a um curso e professor.
*    **Laboratórios:** Cadastro de nome/identificador, capacidade, localização, etc.
*    **Blocos de Horário:** Cadastro dos blocos de horário da instituição (ex: "07h40 - 08h30").

### 3. Consultas de Horários (RF03)
   O sistema permite a visualização clara dos horários alocados.

*    **Grade Semanal:** Uma tela exibe uma grade semanal (segunda a sábado vs. blocos de horário) que mostra todas as aulas alocadas para um filtro selecionado.
*    **Filtros:** A consulta de horários permite filtrar a grade por **Laboratório**, **Professor** ou **Curso**.

## API Endpoints (REST)

   O backend expõe uma API REST para o frontend consumir. Os principais endpoints são:

| Entidade | Endpoint |
| :--- | :--- |
| Instituições |    `/api/instituicoes` |
| Cursos |    `/api/cursos` |
| Professores |    `/api/professores`  |
| Disciplinas |    `/api/disciplinas` |
| Laboratórios |    `/api/laboratorios` |
| Blocos |    `/api/blocos` |
| Aulas (Alocações) |    `/api/aulas` |

## Como Executar o Projeto

O projeto é dividido em duas pastas: `backend` e `frontend`. Você precisará de dois terminais para executá-lo.

### 1. Backend (API)

1.  Navegue até a pasta do backend:
``
    cd backend
    ``
2.  Instale as dependências:
``
    npm install
    ``   
3.  Crie um arquivo `.env` na raiz da pasta `backend`.
4.  Adicione sua string de conexão do MongoDB Atlas (a cluster tem que ser gratuita) e a porta:
       .env
    MONGO_URI=mongodb+srv://seu_usuario:sua_senha@seu_cluster.mongodb.net/lab_system?retryWrites=true&w=majority
    PORT=5000
       
5.  Inicie o servidor:
``    
    node server.js
    ``
    *O servidor estará rodando em `http://localhost:5000`.*

### 2. Frontend (React)

1.  Em outro terminal, navegue até a pasta do frontend:
``  
    cd frontend
    `` 
2.  Instale as dependências:
``   
    npm install
    `` 
3.  Inicie a aplicação React:
``   
    npm start
    `` 
    *O aplicativo será aberto automaticamente no seu navegador em `http://localhost:3000`.*
