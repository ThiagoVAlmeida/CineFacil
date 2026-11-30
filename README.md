# 🎬 CineFacil

Catálogo de filmes para descobrir, consultar e organizar o que você quer assistir.

🔗 **Aplicação online:** [thiagovalmeida.github.io/CineFacil](https://thiagovalmeida.github.io/CineFacil/)
📁 **Repositório:** [github.com/ThiagoVAlmeida/CineFacil](https://github.com/ThiagoVAlmeida/CineFacil)

---

## Sobre o projeto

O **CineFacil** é uma aplicação web de catálogo de filmes que consome a API do [The Movie Database (TMDB)](https://www.themoviedb.org/) para buscar e exibir informações sobre títulos populares e em cartaz.

A ideia é oferecer uma interface simples e responsiva para explorar filmes, ver lançamentos e avaliações, consultar detalhes de cada título e montar uma lista pessoal com os filmes de interesse. O projeto também foi uma oportunidade de praticar a integração de dados externos com uma interface interativa usando HTML, CSS e JavaScript puro.

## Tecnologias utilizadas

- **HTML5**: estrutura semântica da página, incluindo o elemento `<dialog>` para os modais.
- **CSS3**: layout com Flexbox e Grid, variáveis CSS, tema claro/escuro e design responsivo.
- **JavaScript (ES6+)**: código organizado em módulos (`import`/`export`), `async/await` e `fetch`.
- **localStorage**: persistência da lista pessoal no navegador.
- **API TMDB**: fonte dos dados dos filmes.
- **Google Fonts**: fontes DM Sans e Outfit.

## API utilizada

O projeto usa a API v3 do **The Movie Database (TMDB)**, com os textos retornados em português do Brasil (`language=pt-BR`). Os endpoints consumidos são:

| Endpoint | Uso na aplicação |
| --- | --- |
| `/movie/popular` | Filme em destaque, seção de populares e seção de mais bem avaliados |
| `/movie/now_playing` | Seção de lançamentos recentes |

> A seção "Mais bem avaliados" é montada no próprio front-end: a aplicação ordena os filmes populares pela nota e exibe os 6 primeiros.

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
- **Tratamento de erros** no carregamento da API, com mensagens específicas (falha de conexão, chave inválida, limite de requisições etc.) e botão para tentar novamente.
- **Layout responsivo**, com menu adaptado para telas menores.

## Como executar localmente

### Pré-requisitos

- Um navegador moderno (Chrome, Edge, Firefox ou Safari).
- [Git](https://git-scm.com/) para clonar o repositório.
- Uma chave da API do TMDB (veja a próxima seção).

### Passo a passo

1. Clone o repositório:

   ```bash
   git clone https://github.com/ThiagoVAlmeida/CineFacil.git
   cd CineFacil
   ```

2. Configure sua chave da API, conforme explicado na seção abaixo.

3. Inicie um servidor local. Como o projeto usa módulos ES6, **não funciona abrindo o `index.html` direto no navegador** (`file://`). Escolha uma das opções:

   - **Extensão Live Server (VS Code):** clique com o botão direito no `index.html` e escolha *Open with Live Server*.
   - **Python:**

     ```bash
     python -m http.server 5500
     ```

   - **Node.js:**

     ```bash
     npx serve
     ```

4. Acesse o endereço indicado no terminal (por exemplo, `http://localhost:5500`).

## Configuração da chave da API

O CineFacil precisa de uma chave de API do TMDB para carregar os filmes.

1. Crie uma conta gratuita em [themoviedb.org](https://www.themoviedb.org/signup).
2. No seu perfil, acesse **Configurações → API** e solicite uma chave. Use a **chave da API (v3 auth)**.
3. Abra o arquivo `assets/js/api.js` e substitua o valor da constante `API_KEY` pela sua chave:

   ```js
   const API_KEY = 'SUA_CHAVE_AQUI';
   ```

## Estrutura do projeto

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
        ├── api.js         # Requisições e tratamento de dados da TMDB
        ├── main.js        # Estado, eventos, filtros, busca e carrosséis
        ├── storage.js     # Leitura e escrita da lista no localStorage
        └── ui.js          # Criação dos cards e diálogo de detalhes
```

## Créditos

Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.

*This product uses the TMDB API but is not endorsed or certified by TMDB.*

## Autor

Desenvolvido por **Thiago Vitoria Almeida**.

- GitHub: [@ThiagoVAlmeida](https://github.com/ThiagoVAlmeida)
