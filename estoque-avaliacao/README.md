# StockWise — Sistema de Gerenciamento de Produtos e Estoque

Aplicação SPA desenvolvida com React e TypeScript para cadastro, consulta, listagem, edição e exclusão de produtos, integrada a uma API REST simulada pelo JSON Server.

## Tecnologias

- React 18 e TypeScript (componentes TSX)
- Vite
- React Router DOM
- Fetch API
- JSON Server 0.17.4
- CSS responsivo
- Lucide React (ícones)

## Requisitos

- Node.js 18 ou superior
- npm

## Instalação e execução

1. Abra o terminal na pasta do projeto.
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie o arquivo `.env` copiando o `.env.example`:

   ```env
   VITE_API_URL=http://localhost:3001
   ```

4. Abra um terminal e inicie a API JSON Server:

   ```bash
   npm run server
   ```

5. Abra outro terminal na pasta do projeto e inicie o frontend:

   ```bash
   npm run dev
   ```

6. Acesse o endereço informado pelo Vite, normalmente `http://localhost:5173`.

A API ficará disponível em `http://localhost:3001/produtos`.

## Funcionalidades

- Cadastro de produtos com nome, descrição, categoria, preço, quantidade, SKU e data automática.
- Validação dos campos e verificação de SKU duplicado.
- Listagem obtida por requisição HTTP real à API.
- Busca por nome e filtro por categoria.
- Edição com formulário preenchido com os dados existentes.
- Exclusão com confirmação e atualização da interface após sucesso.
- Página de detalhes com rota identificada pelo ID.
- Indicadores de produtos cadastrados, unidades totais e produtos com estoque inferior a 5 unidades.
- Estados de carregamento, erro, vazio e mensagens de sucesso.
- Prevenção de envio repetido durante o salvamento.
- Layout responsivo para computador, tablet e celular.

## Organização do código

```text
src/
├── components/       # Componentes reutilizáveis e formulário
├── hooks/            # Custom Hook useProducts
├── pages/            # Dashboard, formulário e detalhes
├── services/         # Comunicação HTTP com JSON Server
├── types/            # Contratos TypeScript
├── App.tsx           # Rotas da aplicação
├── main.tsx          # Ponto de entrada
└── styles.css        # Estilos e responsividade

db.json               # Dados iniciais da API
.env.example          # Exemplo de configuração da API
```

## Endpoints utilizados

| Operação | Método | Endpoint |
|---|---|---|
| Listar produtos | GET | `/produtos` |
| Consultar produto | GET | `/produtos/:id` |
| Cadastrar | POST | `/produtos` |
| Atualizar | PUT | `/produtos/:id` |
| Excluir | DELETE | `/produtos/:id` |

## Build de produção

```bash
npm run build
```

Os arquivos compilados serão gerados na pasta `dist/`.

## Entrega pelo GitHub

1. Crie um repositório no GitHub.
2. Envie o código-fonte, `db.json`, `package.json`, `.env.example` e este README.
3. Não envie `node_modules`, `dist` ou o arquivo `.env`.
4. Envie ao professor o link direto do repositório.

## Identificação do estudante

Preencha seu nome e identificação acadêmica conforme solicitado pelo professor.
