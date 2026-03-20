#  Cantinho da Nega — Sistema de Gestão de Reservas

![Dashboard](screenshot_dashboard.webp)

## 1. Visão Geral do Projeto

O **Cantinho da Nega** é um sistema de gestão de reservas **Full Stack** completo, projetado para pequenos negócios que necessitam de uma ferramenta simples, profissional e eficiente para agendar e gerenciar compromissos de clientes. A aplicação foi desenvolvida com uma arquitetura moderna, separando claramente as responsabilidades entre o back-end e o front-end.

A interface do usuário foi cuidadosamente desenhada com uma identidade visual baseada nas cores **amarelo (#F5C518)** e **azul (#1A3A6B)**, proporcionando uma experiência de uso agradável e profissional.

### 1.1. Funcionalidades Principais

- **Dashboard Interativo:** Visualização rápida das reservas do dia e estatísticas gerais (total de reservas, confirmadas, canceladas).
- **Cadastro de Reservas:** Formulário intuitivo para adicionar novas reservas com nome do cliente, telefone, data, horário e observações.
- **Listagem e Filtragem:** Tabela completa de todas as reservas, com filtros dinâmicos por nome do cliente e data, além da opção de visualizar apenas reservas futuras.
- **Atualização e Exclusão:** Gerenciamento completo do ciclo de vida de uma reserva, permitindo editar informações ou cancelar um agendamento.
- **Histórico de Reservas:** Registro automático de todas as reservas passadas, garantindo a manutenção de dados históricos para consulta.

### 1.2. Telas do Sistema

| Tela de Nova Reserva | Tela de Histórico |
| :---: | :---: |
| ![Formulário de Nova Reserva](screenshot_nova_reserva.webp) | ![Histórico de Reservas](screenshot_historico.webp) |

## 2. Tecnologias Utilizadas

O projeto foi construído utilizando um conjunto de tecnologias modernas e robustas, amplamente adotadas no mercado de desenvolvimento de software.

| Camada | Tecnologia | Descrição |
| :--- | :--- | :--- |
| **Back-end** | **Node.js** | Ambiente de execução JavaScript no servidor. |
| | **Express.js** | Framework minimalista para construção de APIs REST. |
| | **pg (node-postgres)** | Driver nativo PostgreSQL para Node.js — SQL puro, sem ORM. |
| | **PostgreSQL** | Banco de dados relacional de código aberto, robusto e confiável. |
| **Front-end** | **React** | Biblioteca JavaScript para construção de interfaces de usuário. |
| | **Vite** | Ferramenta de build e desenvolvimento front-end extremamente rápida. |
| | **Axios** | Cliente HTTP para realizar requisições à API do back-end. |
| | **React Router** | Biblioteca para gerenciamento de rotas na aplicação React. |
| **Estilização** | **CSS Puro** | Estilização customizada com variáveis CSS para um tema consistente. |

## 3. Configuração e Execução do Ambiente

Siga os passos abaixo para configurar e executar o projeto em seu ambiente de desenvolvimento local.

### 3.1. Pré-requisitos

- **Node.js** (versão 18 ou superior)
- **npm** (geralmente instalado com o Node.js)
- **PostgreSQL** (servidor de banco de dados instalado e em execução)
- Um cliente de banco de dados como **DBeaver** ou **pgAdmin** (recomendado).

### 3.2. Configuração do Banco de Dados (PostgreSQL)

1.  **Crie o Banco de Dados:**
    - Abra seu cliente PostgreSQL (ou use o terminal) e execute o seguinte comando SQL para criar o banco de dados do projeto:
      ```sql
      CREATE DATABASE cantinho_da_nega;
      ```

2.  **Inicialize a Tabela de Reservas:**
    - Navegue até a pasta `backend` do projeto e execute o script SQL de inicialização:
      ```bash
      psql -U postgres -d cantinho_da_nega -f init-db.sql
      ```
    - Ou, se preferir, copie e cole o conteúdo do arquivo `backend/init-db.sql` em seu cliente PostgreSQL e execute.
    - Este script criará a tabela `reservas` com os campos necessários, índices para otimização e triggers para atualizar automaticamente o campo `updated_at`.

3.  **Configure a Conexão (Opcional):**
    - O back-end se conecta ao banco de dados usando as variáveis de ambiente definidas no arquivo `backend/.env`.
    - Edite o arquivo `backend/.env` se suas credenciais do PostgreSQL forem diferentes:
      ```env
      DB_USER=postgres
      DB_PASSWORD=sua_senha_aqui
      DB_HOST=localhost
      DB_PORT=5432
      DB_NAME=cantinho_da_nega
      ```

### 3.3. Configuração do Back-end

1.  **Navegue até a pasta do back-end:**
    ```bash
    cd backend
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Inicie o servidor back-end:**
    - O servidor será iniciado em modo de desenvolvimento (com hot-reload) na porta `3001`.
    ```bash
    npm run dev
    ```
    - Você deverá ver uma mensagem como: `✅ Servidor rodando em http://localhost:3001`

### 3.4. Configuração do Front-end

1.  **Abra um novo terminal e navegue até a pasta do front-end:**
    ```bash
    cd frontend
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Inicie o servidor de desenvolvimento front-end:**
    - A aplicação React será iniciada e estará acessível em `http://localhost:5173`.
    ```bash
    npm run dev
    ```

Após seguir todos os passos, a aplicação estará totalmente funcional em seu ambiente local. Acesse `http://localhost:5173` no seu navegador para começar a usar o sistema.

## 4. Estrutura e Arquitetura

O projeto segue uma arquitetura de camadas bem definida, promovendo a separação de responsabilidades, manutenibilidade e escalabilidade.

### 4.1. Arquitetura do Back-end

O back-end utiliza uma arquitetura baseada em **Controllers, Services e Repositories**.

```
backend/
 ├── init-db.sql         # Script SQL para inicializar o banco de dados
 ├── src/
 │   ├── config/         # Configuração do driver PostgreSQL
 │   ├── controllers/    # Camada de HTTP (req, res)
 │   ├── middlewares/    # Middlewares globais (ex: tratamento de erros)
 │   ├── models/         # Camada de domínio (regras de negócio puras)
 │   ├── repositories/   # Camada de acesso a dados (SQL puro com 'pg')
 │   ├── routes/         # Definição dos endpoints da API
 │   ├── services/       # Camada de regras de negócio e orquestração
 │   └── server.js       # Ponto de entrada e configuração do Express
 └── package.json
```

- **`server.js`**: Ponto de entrada. Configura o Express, middlewares (CORS, Helmet, Morgan) e inicia o servidor.
- **`routes/`**: Define os endpoints da API (ex: `/api/v1/reservas`) e os associa aos métodos do Controller.
- **`controllers/`**: Recebe as requisições HTTP, extrai dados (params, body) e chama o Service correspondente. Formata e envia a resposta (JSON).
- **`services/`**: Contém a lógica de negócio principal. Orquestra as operações, valida dados de entrada e chama o Repository.
- **`repositories/`**: A única camada que interage diretamente com o banco de dados, utilizando o driver `pg` para executar SQL puro (CRUD).
- **`models/`**: Define a estrutura e as regras de validação do domínio (ex: uma reserva deve ter um nome com no mínimo 2 caracteres).
- **`config/database.js`**: Configura e exporta o pool de conexões PostgreSQL usando o driver `pg`.

### 4.2. Arquitetura do Front-end

O front-end é estruturado por funcionalidade, facilitando a localização e manutenção dos componentes.

```
frontend/
 └── src/
     ├── components/  # Componentes reutilizáveis (Sidebar, Modal, Badge)
     ├── pages/       # Componentes de página (Dashboard, ListaReservas)
     ├── routes/      # Configuração das rotas da aplicação
     ├── services/    # Lógica de comunicação com a API (Axios)
     ├── styles/      # Estilos globais (global.css)
     ├── App.jsx      # Componente raiz da aplicação
     └── main.jsx     # Ponto de entrada do React
```

- **`pages/`**: Cada arquivo representa uma tela completa do sistema (ex: `Dashboard.jsx`).
- **`components/`**: Peças de UI reutilizáveis em várias páginas (ex: `StatusBadge.jsx`, `ModalConfirmar.jsx`).
- **`services/api.js`**: Centraliza a configuração do Axios e exporta funções para consumir cada endpoint da API do back-end (ex: `getReservas`, `createReserva`).
- **`routes/AppRoutes.jsx`**: Utiliza o `react-router-dom` para mapear as URLs (ex: `/reservas`) aos seus respectivos componentes de página.

## 5. Endpoints da API REST

A API segue os padrões RESTful para manipulação do recurso `Reserva`.

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/v1/reservas` | Lista todas as reservas. Aceita filtros via query string (`nomeCliente`, `dataReserva`, `futuras`, `historico`). |
| `GET` | `/api/v1/reservas/hoje` | Retorna as reservas do dia e estatísticas para o Dashboard. |
| `GET` | `/api/v1/reservas/:id` | Busca uma reserva específica pelo seu ID. |
| `POST` | `/api/v1/reservas` | Cria uma nova reserva. |
| `PUT` | `/api/v1/reservas/:id` | Atualiza uma reserva existente. |
| `DELETE` | `/api/v1/reservas/:id` | Exclui uma reserva. |

## 6. Detalhes da Implementação com SQL Puro

O projeto utiliza o driver `pg` (node-postgres) para comunicação com o PostgreSQL, eliminando a necessidade de um ORM como o Prisma. Isso oferece várias vantagens:

- **Performance:** SQL puro é geralmente mais rápido que ORMs, pois não há camada de abstração.
- **Controle Total:** Você tem controle completo sobre as queries SQL executadas.
- **Simplicidade:** Menos dependências e código mais direto.

### 6.1. Exemplo de Query no Repository

```javascript
async findAll(filtros = {}) {
  let query = 'SELECT * FROM reservas WHERE 1=1';
  const params = [];
  let paramIndex = 1;

  if (filtros.nomeCliente) {
    query += ` AND nome_cliente ILIKE $${paramIndex}`;
    params.push(`%${filtros.nomeCliente}%`);
    paramIndex++;
  }

  query += ' ORDER BY data_reserva ASC';
  const result = await pool.query(query, params);
  return result.rows;
}
```

As queries utilizam **prepared statements** (`$1`, `$2`, etc.) para prevenir SQL injection e garantir segurança.

## 7. Scripts Disponíveis

### Back-end

```bash
npm run dev      # Inicia o servidor em modo de desenvolvimento
npm run build    # Compila o projeto (se aplicável)
npm start        # Inicia o servidor em modo de produção
```

### Front-end

```bash
npm run dev      # Inicia o servidor de desenvolvimento Vite
npm run build    # Compila o projeto para produção
npm run preview  # Visualiza a build de produção localmente
```

## 8. Troubleshooting

### Erro: "Conectado ao PostgreSQL com sucesso" não aparece

- Verifique se o PostgreSQL está rodando em sua máquina.
- Verifique as credenciais no arquivo `.env` do back-end.
- Certifique-se de que o banco de dados `cantinho_da_nega` foi criado.

### Erro: "Network Error" no front-end

- Verifique se o servidor back-end está rodando em `http://localhost:3001`.
- Verifique se o arquivo `.env` do front-end está apontando para a URL correta da API.

### Erro: "Tabela 'reservas' não existe"

- Execute o script `init-db.sql` para criar a tabela:
  ```bash
  psql -U postgres -d cantinho_da_nega -f init-db.sql
  ```

---

**Desenvolvido com ❤️ para o Cantinho da Nega**(minha Mâe)

