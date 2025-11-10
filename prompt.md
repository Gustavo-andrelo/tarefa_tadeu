@projeto @backend @frontend

respostas: pt-br

**Título:** Geração de Sistema de Alocação de Laboratórios com Lógica de Negócio Específica

**Instrução:** Por favor, gere um sistema web completo (backend e frontend) com base nos requisitos detalhados a seguir. É crucial que a lógica de negócio, os nomes de funções e as validações sejam implementados exatamente como descrito.

1.) se não existir, crie a pasta `sistema-labs`
2.) se não existir, crie a pasta `sistema-labs/backend` (manualmente)
3.) dentro da pasta `backend`, inicie o Node.js com `npm init -y` e instale as dependências: `npm install express mongoose cors dotenv`
4.) volte para a pasta raiz `sistema-labs`
5.) execute o comando `npx create-react-app frontend` (este comando criará a pasta `frontend` e instalará o React)
6.) dentro da pasta `frontend` (recém-criada), instale as dependências: `npm install axios react-router-dom`
7.) configure o `backend` com `node_modules`, `models`, `routes`, `controllers` e `server.js`
8.) configure o `frontend` com `node_modules`, `pages`, `services` e `App.js`
9.) inclua o arquivo `.gitignore` no `backend` (para `node_modules` e `.env`)
10.) inclua o arquivo `.gitignore` no `frontend` (para `node_modules`)
11.) inclua um arquivo `.env` no `backend` para a string de conexão do MongoDB
12.) defina os modelos de dados (tabelas) do sistema com os seguintes atributos:
    * **Instituição**: nome, sigla, CNPJ (opcional), endereço (opcional), status.
    * **Curso**: instituição (referência), nome, turno(s), status.
    * **Professor**: nome, e-mail institucional, telefone (opcional), status.
    * **Disciplina**: **codigo** (String, required), curso (referência), nome, carga horária, professor (referência, opcional), status.
    * **Laboratório**: nome/identificador, capacidade, localização (opcional), status.
    * **Blocos de horário**: turno, dia da semana, início, fim, ordem.
    * **Aulas**: semestre, cursoId (referência), disciplinaId (referência), professorId (referência), laboratorioId (referência), diaSemana, blocos (array de referências), dataInicio (opcional), dataFim (opcional).

13.) crie os seguintes ficheiros no **backend** com esta lógica de implementação específica:
    * Na pasta `models/`: Crie os 8 ficheiros de schema (`Instituicao.js`, `Curso.js`, `Professor.js`, `Disciplina.js`, `Laboratorio.js`, `Bloco.js`, `Aula.js`).
    * Na pasta `controllers/`:
        * Crie um helper `_crudControllerFactory.js`. Esta factory deve exportar uma função `createCrudController` que recebe um Modelo e retorna um objeto com 5 funções: `create`, `getAll`, `getById`, `update`, `delete`. A função `update` deve usar `findByIdAndUpdate` com as opções `{ new: true, runValidators: true }`. A função `create` deve tratar erros com `catch` e retornar status 400.
        * Crie os controllers `instituicaoController.js`, `professorController.js`, `laboratorioController.js`, `blocoController.js` usando a `_crudControllerFactory`.
        * **Importante:** Em `cursoController.js`, sobrescreva o método `getAll` para usar `.populate('instituicaoId')`.
        * **Importante:** Em `disciplinaController.js`, sobrescreva o método `getAll` para usar `.populate('cursoId').populate('professorId')`.
        * **Importante:** Em `aulaController.js`, implemente a lógica de negócio principal:
            * O `getAll` deve popular 5 campos: `disciplinaId`, `professorId`, `laboratorioId`, `blocos`, `cursoId`.
            * O `create` (POST) deve, **antes de salvar**, realizar duas buscas `Aula.findOne` para validação:
                1.  **Conflito de Laboratório:** Verifique `semestre`, `laboratorioId`, `diaSemana`, e `blocos: { $in: req.body.blocos }`. Se encontrar, retorne um status 409 com a mensagem "Conflito de Laboratório...".
                2.  **Conflito de Professor:** Verifique `semestre`, `professorId`, `diaSemana`, e `blocos: { $in: req.body.blocos }`. Se encontrar, retorne um status 409 com a mensagem "Conflito de Professor...".
            * O `delete` deve ser um `findByIdAndDelete`.
    * Na pasta `routes/`: Crie as 8 rotas (`instituicaoRoutes.js`, etc.) que conectam os endpoints HTTP (POST, GET, PUT, DELETE) aos seus respectivos controllers.

14.) crie os seguintes ficheiros no **frontend** com esta lógica de implementação específica:
    * Em `src/index.css`: Crie estilos CSS globais para um layout profissional, incluindo `grid-template-columns: 1fr 2fr` para formulários e cores distintas para botões de `edit`, `delete`, e `cancel`.
    * Em `src/index.js`: **Remova** o `<React.StrictMode>`.
    * Em `src/App.js`: Use `react-router-dom` para configurar todas as 8 rotas, usando `NavLink` na barra de navegação para estilização ativa.
    * Na pasta `services/`:
        * Crie `api.js`. Dentro dele, crie uma função `createCrudService(endpoint)` que retorna um objeto com 5 funções (`getAll`, `getById`, `create`, `update`, `delete`) que usam `axios` (ex: `create: (data) => api.post(endpoint, data)`). Exporte esta função.
    * Na pasta `pages/`:
        * Crie as 6 páginas de CRUD (`InstituicaoPage.js`, `ProfessorPage.js`, `LaboratorioPage.js`, `BlocoPage.js`, `CursoPage.js`, `DisciplinaPage.js`). Todas devem usar o `createCrudService`, `useState` para `formData` e `useEffect` para carregar os dados.
        * **Importante:** Em `DisciplinaPage.js`, o formulário deve incluir o campo `codigo`. A função `handleSubmit` deve converter `cargaHoraria` para `Number(formData.cargaHoraria)` e `professorId` para `null` (se `formData.professorId` for `''`) antes de enviar. A função `handleEdit` deve tratar os IDs populados (ex: `cursoId: item.cursoId?._id`).
        * **Importante:** Em `AlocacaoPage.js`:
            * O `useEffect` inicial deve carregar dados de 5 serviços: `disciplina`, `professor`, `laboratorio`, `bloco`, `aula`.
            * Deve haver um `useEffect` que filtra a lista de `blocos` quando `formData.diaSemana` ou `blocos` (a lista total) mudarem.
            * Deve haver um `useEffect` que, ao mudar `formData.disciplinaId`, auto-preencha `formData.professorId` e `formData.cursoId` com os dados da disciplina selecionada.
            * A seleção de blocos deve ser feita por `checkbox`.
            * O `handleSubmit` deve ter um `try...catch` que, em caso de erro 409, exiba a `error.response.data.msg` do backend.
        * **Importante:** Em `ConsultaHorarioPage.js`:
            * Deve ter 3 `useState` para os filtros: `filtroLab`, `filtroProf`, `filtroCurso`.
            * A grade (tabela) deve ser renderizada baseada em uma lista de `blocosUnicos` (agrupados por `inicio-fim`, independentemente do dia).
            * A lógica de preenchimento da célula (`findAulas`) deve filtrar as aulas que correspondem ao `dia` e à `bloco.ordem`.