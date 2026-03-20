#  Cantinho da Nega — Guia de Testes da API com Postman

Este documento detalha como testar os endpoints da API do sistema "Cantinho da Nega" utilizando o Postman (ou qualquer outra ferramenta de teste de API, como Insomnia ou cURL).

## 1. Pré-requisitos

Antes de iniciar os testes, certifique-se de que:

1.  O **back-end** do sistema "Cantinho da Nega" está em execução. Siga as instruções no `README.md` para iniciar o servidor Node.js (geralmente em `http://localhost:3001`).
2.  Você tem o **Postman** (ou ferramenta similar) instalado e configurado.

## 2. Base URL da API

Todos os endpoints da API utilizam a seguinte base URL:

`http://localhost:3001/api/v1`

## 3. Endpoints da API

### 3.1. `POST /reservas` - Criar uma Nova Reserva

Cria uma nova reserva no sistema.

-   **Método:** `POST`
-   **URL:** `http://localhost:3001/api/v1/reservas`
-   **Headers:**
    -   `Content-Type: application/json`
-   **Body (raw, JSON):**

    ```json
    {
      "nomeCliente": "Cliente Teste Postman",
      "telefone": "(99) 99999-9999",
      "dataReserva": "2026-03-20",
      "horario": "10:30",
      "observacao": "Reserva criada via Postman para teste.",
      "status": "CONFIRMADO"
    }
    ```

-   **Respostas Esperadas:**
    -   **`201 Created`** (Sucesso):

        ```json
        {
          "sucesso": true,
          "mensagem": "Reserva criada com sucesso!",
          "dados": {
            "id": 1,
            "nome_cliente": "Cliente Teste Postman",
            "telefone": "(99) 99999-9999",
            "data_reserva": "2026-03-20T03:00:00.000Z",
            "horario": "10:30",
            "observacao": "Reserva criada via Postman para teste.",
            "status": "CONFIRMADO",
            "created_at": "2026-03-13T12:00:00.000Z",
            "updated_at": "2026-03-13T12:00:00.000Z"
          }
        }
        ```

    -   **`400 Bad Request`** (Dados inválidos):

        ```json
        {
          "sucesso": false,
          "mensagem": "Erro de validação",
          "erros": [
            "Nome do cliente é obrigatório.",
            "Telefone deve ter pelo menos 8 caracteres."
          ]
        }
        ```

### 3.2. `GET /reservas` - Listar Todas as Reservas

Retorna uma lista de todas as reservas, com opções de filtro.

-   **Método:** `GET`
-   **URL:** `http://localhost:3001/api/v1/reservas`
-   **Parâmetros de Query (Opcionais):**
    -   `nomeCliente`: Filtra por nome do cliente (busca parcial, case-insensitive).
    -   `dataReserva`: Filtra por uma data específica (formato `YYYY-MM-DD`).
    -   `futuras`: Se `true`, retorna apenas reservas com data igual ou posterior à data atual.
    -   `historico`: Se `true`, retorna apenas reservas com data anterior à data atual.

-   **Exemplos de URL:**
    -   Todas as reservas: `http://localhost:3001/api/v1/reservas`
    -   Reservas futuras: `http://localhost:3001/api/v1/reservas?futuras=true`
    -   Reservas de um cliente: `http://localhost:3001/api/v1/reservas?nomeCliente=Cliente Teste`
    -   Reservas de uma data específica: `http://localhost:3001/api/v1/reservas?dataReserva=2026-03-20`

-   **Respostas Esperadas:**
    -   **`200 OK`** (Sucesso):

        ```json
        {
          "sucesso": true,
          "total": 1,
          "dados": [
            {
              "id": 1,
              "nome_cliente": "Cliente Teste Postman",
              "telefone": "(99) 99999-9999",
              "data_reserva": "2026-03-20T03:00:00.000Z",
              "horario": "10:30",
              "observacao": "Reserva criada via Postman para teste.",
              "status": "CONFIRMADO",
              "created_at": "2026-03-13T12:00:00.000Z",
              "updated_at": "2026-03-13T12:00:00.000Z"
            }
          ]
        }
        ```

### 3.3. `GET /reservas/hoje` - Listar Reservas do Dia e Estatísticas

Retorna as reservas agendadas para o dia atual e um resumo de estatísticas.

-   **Método:** `GET`
-   **URL:** `http://localhost:3001/api/v1/reservas/hoje`

-   **Respostas Esperadas:**
    -   **`200 OK`** (Sucesso):

        ```json
        {
          "sucesso": true,
          "reservas": [
            {
              "id": 2,
              "nome_cliente": "Cliente de Hoje",
              "telefone": "(11) 91234-5678",
              "data_reserva": "2026-03-13T03:00:00.000Z",
              "horario": "11:00",
              "observacao": null,
              "status": "PENDENTE",
              "created_at": "2026-03-13T12:00:00.000Z",
              "updated_at": "2026-03-13T12:00:00.000Z"
            }
          ],
          "estatisticas": {
            "confirmadas": 0,
            "pendentes": 1,
            "canceladas": 0
          }
        }
        ```

### 3.4. `GET /reservas/:id` - Buscar Reserva por ID

Retorna os detalhes de uma reserva específica pelo seu ID.

-   **Método:** `GET`
-   **URL:** `http://localhost:3001/api/v1/reservas/{id}` (substitua `{id}` pelo ID da reserva)
-   **Exemplo de URL:** `http://localhost:3001/api/v1/reservas/1`

-   **Respostas Esperadas:**
    -   **`200 OK`** (Sucesso):

        ```json
        {
          "sucesso": true,
          "dados": {
            "id": 1,
            "nome_cliente": "Cliente Teste Postman",
            "telefone": "(99) 99999-9999",
            "data_reserva": "2026-03-20T03:00:00.000Z",
            "horario": "10:30",
            "observacao": "Reserva criada via Postman para teste.",
            "status": "CONFIRMADO",
            "created_at": "2026-03-13T12:00:00.000Z",
            "updated_at": "2026-03-13T12:00:00.000Z"
          }
        }
        ```

    -   **`404 Not Found`** (Reserva não encontrada):

        ```json
        {
          "sucesso": false,
          "mensagem": "Reserva não encontrada."
        }
        ```

### 3.5. `PUT /reservas/:id` - Atualizar uma Reserva Existente

Atualiza os dados de uma reserva específica.

-   **Método:** `PUT`
-   **URL:** `http://localhost:3001/api/v1/reservas/{id}` (substitua `{id}` pelo ID da reserva)
-   **Headers:**
    -   `Content-Type: application/json`
-   **Body (raw, JSON):**

    ```json
    {
      "nomeCliente": "Cliente Atualizado",
      "horario": "11:00",
      "status": "PENDENTE"
    }
    ```

-   **Respostas Esperadas:**
    -   **`200 OK`** (Sucesso):

        ```json
        {
          "sucesso": true,
          "mensagem": "Reserva atualizada com sucesso!",
          "dados": {
            "id": 1,
            "nome_cliente": "Cliente Atualizado",
            "telefone": "(99) 99999-9999",
            "data_reserva": "2026-03-20T03:00:00.000Z",
            "horario": "11:00",
            "observacao": "Reserva criada via Postman para teste.",
            "status": "PENDENTE",
            "created_at": "2026-03-13T12:00:00.000Z",
            "updated_at": "2026-03-13T12:05:00.000Z"
          }
        }
        ```

    -   **`400 Bad Request`** (Dados inválidos)
    -   **`404 Not Found`** (Reserva não encontrada)

### 3.6. `DELETE /reservas/:id` - Excluir uma Reserva

Remove uma reserva do sistema.

-   **Método:** `DELETE`
-   **URL:** `http://localhost:3001/api/v1/reservas/{id}` (substitua `{id}` pelo ID da reserva)
-   **Exemplo de URL:** `http://localhost:3001/api/v1/reservas/1`

-   **Respostas Esperadas:**
    -   **`200 OK`** (Sucesso):

        ```json
        {
          "sucesso": true,
          "mensagem": "Reserva excluída com sucesso!",
          "dados": {
            "id": 1,
            "nome_cliente": "Cliente Atualizado",
            "telefone": "(99) 99999-9999",
            "data_reserva": "2026-03-20T03:00:00.000Z",
            "horario": "11:00",
            "observacao": "Reserva criada via Postman para teste.",
            "status": "PENDENTE",
            "created_at": "2026-03-13T12:00:00.000Z",
            "updated_at": "2026-03-13T12:05:00.000Z"
          }
        }
        ```

    -   **`404 Not Found`** (Reserva não encontrada)

## 4. Dicas para o Postman

-   **Variáveis de Ambiente:** Crie uma variável de ambiente no Postman (ex: `baseUrl`) com o valor `http://localhost:3001/api/v1` para facilitar a construção das URLs.
-   **Coleções:** Organize suas requisições em coleções para cada endpoint (ex: "Reservas - GET", "Reservas - POST").
-   **Testes Automatizados:** O Postman permite escrever scripts de teste (em JavaScript) para validar as respostas da API (ex: verificar o status code, o tipo de dados, a presença de campos específicos).

Com este guia, você poderá testar exaustivamente a API do "Cantinho da Nega" e garantir seu correto funcionamento. Enjoy!
