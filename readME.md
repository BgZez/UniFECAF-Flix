# UniFECAF Flix - API de Filmes

API REST desenvolvida em Node.js, seguindo o padrão **MVC (Model-View-Controller)**, com acesso ao banco de dados **MySQL** via **Prisma**.

## Tecnologias utilizadas

- Node.js
- Express
- Prisma (acesso ao MySQL)
- MySQL

## Estrutura do projeto

```
UniFECAFFlix/
├── app.js
├── routes/
│   └── filmesRoutes.js
├── controller/
│   └── controllerFilmes.js
├── model/
│   └── DAO/
│       └── filmesDAO.js
├── .env
└── package.json
```

## Banco de dados

Banco: `db_filmes_uniflix`
Tabela: `tbl_filmes`

```sql
CREATE TABLE tbl_filmes (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(80) NOT NULL,
    genero VARCHAR(30) NOT NULL,
    idade VARCHAR(255) NOT NULL,
    sinopse VARCHAR(500) NOT NULL DEFAULT ''
);
```

> A coluna `sinopse` foi adicionada via `ALTER TABLE` em relação ao script
> original, para atender ao requisito de filtro por nome **ou sinopse**.

## Como executar o projeto

1. Clone o repositório e instale as dependências:
   ```bash
   npm install
   ```

2. Crie um arquivo `.env` na raiz do projeto com a conexão do banco:
   ```
   DATABASE_URL="mysql://usuario:senha@localhost:3306/db_filmes_uniflix"
   ```

3. Inicie o servidor:
   ```bash
   node app.js
   ```

4. A API estará disponível em:
   ```
   http://localhost:8080
   ```

## Endpoints

### 1. Listar todos os filmes
```
GET /v1/controle-filmes/filme
```

**Resposta (200):**
```json
{
  "count": 2,
  "filmes": [
    { "id": 1, "nome": "Homem Aranha 2", "genero": "Ação", "idade": "+12", "sinopse": "..." }
  ]
}
```

**Resposta (404):** nenhum filme cadastrado.

---

### 2. Buscar filme por ID
```
GET /v1/controle-filmes/filme/:id
```

**Exemplo:** `/v1/controle-filmes/filme/1`

**Resposta (200):** dados do filme encontrado.
**Resposta (404):** filme não encontrado.

---

### 3. Filtrar filmes por nome ou sinopse
```
GET /v1/controle-filmes/filtro/filme?nome=xxx
```

**Exemplo:** `/v1/controle-filmes/filtro/filme?nome=aranha`

Retorna todos os filmes cujo **nome** ou **sinopse** contenham o termo informado.

**Resposta (200):** lista de filmes encontrados.
**Resposta (400):** parâmetro `nome` não informado.
**Resposta (404):** nenhum filme encontrado para o termo.

## Observações de boas práticas adotadas

- Consultas ao banco feitas com `prisma.$queryRaw` usando **template strings**,
  o que faz o Prisma parametrizar os valores automaticamente e evitar
  **SQL Injection**.
- Separação de responsabilidades: rotas (`routes`), regras de negócio
  (`controller`) e acesso a dados (`model/DAO`).
- Códigos de status HTTP seguindo o padrão REST (200, 400, 404).