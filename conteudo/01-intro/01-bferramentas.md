# Ferramentas Iniciais 🛠️

Para desenvolver em React moderno, deixamos de lado o script tag simples e usamos um ecossistema poderoso.

## 1. Node.js e NPM
O **Node.js** permite rodar JS fora do navegador. Precisamos dele não para o site em si, mas para as FERRAMENTAS de construção.
O **NPM** (Node Package Manager) gerencia bibliotecas. É com ele que instalamos o React.

## 2. Vite (O Bundler)
Antigamente usávamos o `create-react-app` (que usava Webpack). Era lento.
Hoje usamos **Vite**. Ele é extremamente rápido.

### Como criar um projeto:
```bash
npm create vite@latest nome-do-projeto -- --template react
```

## 3. Estrutura de Pastas Padrão
- `node_modules/`: Bibliotecas instaladas (NUNCA MEXA AQUI!).
- `public/`: Arquivos estáticos (imagens, favicon) que não passam pelo processamento.
- `src/`: Onde a mágica acontece. Seu código fonte.
  - `main.jsx`: O ponto de entrada.
  - `App.jsx`: O componente principal.
- `package.json`: Lista de dependências e scripts do projeto.

---
**Nota:** React é uma biblioteca, não um framework completo (como Angular). Mas com essas ferramentas, ele ganha superpoderes.
