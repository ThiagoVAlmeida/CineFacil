# 🎬 CineFacil

Catálogo de filmes para descobrir, consultar e organizar o que você quer assistir.

🔗 **Aplicação online:** [thiagovalmeida.github.io/CineFacil](https://thiagovalmeida.github.io/CineFacil/)
📁 **Repositório do frontend:** [github.com/ThiagoVAlmeida/CineFacil](https://github.com/ThiagoVAlmeida/CineFacil)
⚙️ **Repositório do backend:** [github.com/ThiagoVAlmeida/CineFacil---Backend](https://github.com/ThiagoVAlmeida/CineFacil---Backend)

---

## Sobre o projeto

O **CineFacil** é uma aplicação web de catálogo de filmes que exibe informações sobre títulos populares e em cartaz, obtidas do [The Movie Database (TMDB)](https://www.themoviedb.org/).

A ideia é oferecer uma interface simples e responsiva para explorar filmes, ver lançamentos e avaliações, consultar detalhes de cada título e montar uma lista pessoal com os filmes de interesse. O projeto também foi uma oportunidade de praticar a integração de dados externos com uma interface interativa usando HTML, CSS e JavaScript puro e a construção de um backend próprio para intermediar o acesso à API.

## Arquitetura

O projeto é dividido em **dois repositórios independentes**: o frontend (este repositório) e o backend ([CineFacil---Backend](https://github.com/ThiagoVAlmeida/CineFacil---Backend)). O frontend **não consulta mais a API do TMDB diretamente**: ele conversa apenas com o backend, e o backend é o único que acessa o TMDB.

```text
┌──────────────────┐   GET /api/movies    ┌──────────────────────┐   /movie/popular      ┌──────────┐
│     Frontend     │   GET /api/recent    │       Backend        │   /movie/now_playing  │   TMDB   │
│  (GitHub Pages)  │ ───────────────────▶ │       (Vercel)       │ ────────────────────▶ │   API v3 │
│                  │ ◀─────────────────── │  TMDB_API_KEY (env)  │ ◀──────────────────── │          │
└──────────────────┘   JSON { results }   └──────────────────────┘   JSON da TMDB        └──────────┘
```

| Camada | Hospedagem | Responsabilidade |
| --- | --- | --- |
| Frontend | GitHub Pages | Interface, busca, filtros, carrosséis, diálogos, tema e Minha Lista (`localStorage`) |
| Backend | Vercel (funções serverless) | Consultar o TMDB com a chave secreta, normalizar os dados e responder ao frontend em JSON |
| TMDB | — | Fonte dos dados dos filmes |

**Fluxo de uma requisição:**

1. Ao abrir a página, o frontend chama `GET /api/movies` e `GET /api/recent` no backend (`https://cinefacil-backend.vercel.app/api`).
2. O backend lê a chave `TMDB_API_KEY` das variáveis de ambiente e consulta o TMDB (`language=pt-BR`, `page=1`).
3. O backend converte cada filme para um formato próprio e responde ao frontend com `{ "results": [ ... ] }`.
4. O frontend renderiza as seções, o filme em destaque, os filtros e a busca a partir dessa resposta.

## Tecnologias utilizadas

**Frontend**

- **HTML5**: estrutura semântica da página, incluindo o elemento `<dialog>` para os modais.
- **CSS3**: layout com Flexbox e Grid, variáveis CSS, tema claro/escuro e design responsivo.
- **JavaScript (ES6+)**: código organizado em módulos (`import`/`export`), `async/await` e `fetch`.
- **localStorage**: persistência da lista pessoal no navegador.
- **Google Fonts**: fontes DM Sans e Outfit.
- **GitHub Pages**: hospedagem do frontend.

**Backend**

- **Node.js (ES Modules)**: funções escritas em JavaScript, usando o `fetch` nativo para consultar o TMDB. O backend não possui dependências externas.
- **Vercel**: hospedagem das funções serverless da pasta `api/` e armazenamento das variáveis de ambiente.
- **API TMDB (v3)**: fonte dos dados dos filmes, consumida exclusivamente pelo backend.

## API utilizada

### API do backend (consumida pelo frontend)

O frontend consome os endpoints abaixo, ambos aceitando apenas o método `GET`. A URL base é `https://cinefacil-backend.vercel.app/api`.

| Endpoint | Consulta no TMDB | Uso na aplicação |
| --- | --- | --- |
| `GET /api/movies` | `/movie/popular` | Filme em destaque, seção de populares e seção de mais bem avaliados |
| `GET /api/recent` | `/movie/now_playing` | Seção de lançamentos recentes |

**Formato da resposta (sucesso, HTTP 200):**

```json
{
  "results": [
    {
      "id": 123,
      "title": "Título do filme",
      "year": 2024,
      "rating": "8.1",
      "genre": "Ação, Aventura",
      "category": "action",
      "poster": "https://image.tmdb.org/t/p/w500/...",
      "backdrop": "https://image.tmdb.org/t/p/original/...",
      "description": "Sinopse do filme.",
      "popularity": 512.3
    }
  ]
}
```

O backend traduz os gêneros do TMDB para cinco categorias internas (`action`, `adventure`, `scifi`, `drama` e `comedy`); a primeira delas é usada como `category` do filme, e os filtros de gênero do frontend usam esse campo.

**Códigos de resposta:**

| Código | Situação |
| --- | --- |
| `200` | Lista de filmes retornada com sucesso |
| `204` | Resposta à requisição de verificação do CORS (`OPTIONS`) |
| `405` | Método diferente de `GET` |
| `502` | Falha ao consultar o TMDB (chave ausente ou inválida, erro de conexão, resposta inválida etc.) |

### API do TMDB (consumida pelo backend)

O backend usa a API v3 do **The Movie Database (TMDB)**, com os textos retornados em português do Brasil (`language=pt-BR`) e sempre a primeira página de resultados.

> A seção "Mais bem avaliados" é montada no próprio front-end: a aplicação ordena os filmes populares (`/api/movies`) pela nota e exibe os 6 primeiros.

## Principais funcionalidades

- **Filme em destaque** no topo da página, com título, nota, ano, sinopse e imagem de fundo.
- **Seções de filmes** em carrosséis com botões de navegação: Filmes em destaque, Lançamentos recentes e Mais bem avaliados.
- **Busca por título**, com mensagem quando nenhum filme é encontrado.
- **Filtros por categoria**: Todos, Populares, Mais bem avaliados, Ação, Comédia, Drama e Ficção Científica.
- **Detalhes do filme** em um diálogo, com pôster, nota, ano, gênero e sinopse.
- **Explorar seção**: botão que abre um diálogo com todos os filmes da seção em formato de grade.
- **Minha Lista**: adicione e remova filmes pelos cards, pelo diálogo de detalhes ou pelo botão do filme em destaque.
- **Armazenamento local**: a lista é salva no `localStorage` e permanece disponível ao reabrir a página no mesmo navegador.
- **Tema claro e escuro**, alternado por um botão no cabeçalho.
- **Tratamento de erros** no carregamento dos dados, com mensagens específicas (falha de conexão com o servidor, rota não encontrada, limite de requisições, resposta inválida etc.) e botão para tentar novamente. Se apenas um dos endpoints falhar, as demais seções continuam sendo exibidas com um aviso.
- **Layout responsivo**, com menu adaptado para telas menores.

## Segurança da chave da API

A chave do TMDB **não existe no código do frontend**. Ela é lida somente pelo backend, na variável de ambiente `TMDB_API_KEY`, configurada nas **Environment Variables** do projeto na Vercel (*Settings → Environment Variables*). Dessa forma:

- o navegador nunca recebe a chave: ele só enxerga as respostas do backend;
- a chave não é versionada no GitHub;
- se a variável não estiver configurada, o backend responde com erro (`502`) em vez de tentar acessar o TMDB.

### CORS

O backend só libera o acesso (`Access-Control-Allow-Origin`) para origens autorizadas. As origens permitidas atualmente são:

| Origem | Uso |
| --- | --- |
| `https://thiagovalmeida.github.io` | Frontend publicado no GitHub Pages |
| `http://localhost:3000` | Desenvolvimento local |
| `http://127.0.0.1:3000` | Desenvolvimento local |

Os endpoints também respondem à requisição `OPTIONS` (HTTP `204`), permitem os métodos `GET` e `OPTIONS` e o cabeçalho `Content-Type`. Requisições vindas de qualquer outra origem não recebem o cabeçalho de autorização e são bloqueadas pelo navegador. Para liberar um novo endereço, é necessário adicioná-lo à lista `allowedOrigins` dos arquivos `api/movies.js` e `api/recent.js` do backend.

## Como executar localmente

### Pré-requisitos

- Um navegador moderno (Chrome, Edge, Firefox ou Safari).
- [Git](https://git-scm.com/) para clonar os repositórios.
- Para rodar também o backend localmente: [Node.js](https://nodejs.org/), a [Vercel CLI](https://vercel.com/docs/cli) e uma chave da API do TMDB (veja a seção "Configuração da chave da API").

### Opção 1: frontend local usando o backend publicado

É o jeito mais simples, pois não exige chave de API: o frontend local usa o backend que já está na Vercel.

1. Clone o repositório do frontend:

   ```bash
   git clone https://github.com/ThiagoVAlmeida/CineFacil.git
   cd CineFacil
   ```

2. Inicie um servidor local **na porta 3000**. Como o projeto usa módulos ES6, **não funciona abrindo o `index.html` direto no navegador** (`file://`). Além disso, o CORS do backend só autoriza `localhost:3000` e `127.0.0.1:3000`; outras portas (como a 5500 do Live Server) serão bloqueadas. Escolha uma das opções:

   - **Python:**

     ```bash
     python -m http.server 3000
     ```

   - **Node.js:**

     ```bash
     npx serve -l 3000
     ```

3. Acesse `http://localhost:3000`.

### Opção 2: frontend e backend locais

1. Clone e configure o backend (veja a seção "Configuração da chave da API"):

   ```bash
   git clone https://github.com/ThiagoVAlmeida/CineFacil---Backend.git
   cd CineFacil---Backend
   ```

2. Inicie o backend com a Vercel CLI em uma porta diferente da do frontend:

   ```bash
   vercel dev --listen 3001
   ```

3. No frontend, abra o arquivo `assets/js/api.js` e altere temporariamente a constante `BASE_URL` para o backend local (lembre-se de reverter antes de publicar):

   ```js
   const BASE_URL = 'http://localhost:3001/api';
   ```

4. Inicie o frontend na porta 3000, conforme a Opção 1, e acesse `http://localhost:3000`.

## Configuração da chave da API

**O frontend não precisa de chave.** A chave do TMDB só é necessária para executar o **backend** (Opção 2) ou para publicá-lo em uma conta própria da Vercel.

1. Crie uma conta gratuita em [themoviedb.org](https://www.themoviedb.org/signup).
2. No seu perfil, acesse **Configurações → API** e solicite uma chave. Use a **chave da API (v3 auth)**.
3. Informe a chave na variável de ambiente `TMDB_API_KEY`:
   - **Na Vercel (produção):** no projeto do backend, acesse *Settings → Environment Variables*, crie a variável `TMDB_API_KEY` com o valor da sua chave e faça um novo deploy.
   - **Localmente:** crie um arquivo `.env.local` na raiz do backend com `TMDB_API_KEY=SUA_CHAVE_AQUI` (ou use `vercel env pull`). Não envie esse arquivo ao GitHub.

## Estrutura do projeto

**Frontend** (este repositório)

```text
CineFacil/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css      # Estilos, temas e responsividade
    ├── img/
    │   ├── tmbd-logo.svg  # Logo do TMDB (atribuição)
    │   └── x-icon.png     # Ícone da página
    └── js/
        ├── api.js         # Requisições ao backend (/api/movies e /api/recent) e tratamento de erros
        ├── main.js        # Estado, eventos, filtros, busca e carrosséis
        ├── storage.js     # Leitura e escrita da lista no localStorage
        └── ui.js          # Criação dos cards e diálogo de detalhes
```

**Backend** ([CineFacil---Backend](https://github.com/ThiagoVAlmeida/CineFacil---Backend))

```text
CineFacil---Backend/
├── package.json
├── vercel.json
├── api/
│   ├── movies.js          # GET /api/movies: filmes populares (CORS, métodos e erros)
│   └── recent.js          # GET /api/recent: lançamentos em cartaz (CORS, métodos e erros)
└── lib/
    └── tmdb.js            # Consulta ao TMDB com TMDB_API_KEY e normalização dos filmes
```

## Créditos

Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.

*This product uses the TMDB API but is not endorsed or certified by TMDB.*

## Autor

Desenvolvido por **Thiago Vitoria Almeida**.

- GitHub: [@ThiagoVAlmeida](https://github.com/ThiagoVAlmeida)
- **Repositório do Backend:** https://github.com/ThiagoVAlmeida/CineFacil---Backend
