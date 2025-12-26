# React Studies: O Guia Definitivo ⚛️

Este repositório é uma documentação viva que uso para guardar tudo que absorvo e pratico para dominar o React que usei para estudar, do zero ao avançado.
Baseado na metodologia da Origamid .

## 📂 Estrutura do Estudo

### 1. [Intro e Ferramentas](./conteudo/01-intro)
- Como começar do jeito certo (nada de `create-react-app`).
- O JavaScript essencial que você TEM que saber (Arrow Functions, Destructuring).

### 2. [Fundamentos](./conteudo/02-fundamentos)
- **JSX**: Entenda porque misturamos HTML no JS.
- **Componentes**: A base de Lego da Web.
- **Props**: Passando dados de pai para filho.
- **Eventos**: Reagindo ao usuário.

### 3. [Hooks Essenciais](./conteudo/03-hooks)
A mágica do React Funcional.
- **useState**: A memória do componente.
- **useEffect**: O ciclo de vida e efeitos colaterais.
- **useRef**: Acessando o DOM.
- **useContext**: Evitando Prop Drilling.
- **useMemo/useCallback**: Performance avançada.

### 4. [Avançado](./conteudo/04-avancado)
- **Custom Hooks**: Como criar suas próprias ferramentas (ex: `useLocalStorage`, `useFetch`).
- **Regras**: O que NÃO fazer com Hooks.

---

## 🏋️‍♂️ Exercícios Práticos

Vá para a pasta [exercicios/](./exercicios) e coloque a mão na massa.
- `ex-03-contador.jsx`: Lógica de Estado básico.
- `ex-05-context-theme.jsx`: Criando um Theme Switcher (Dark Mode).
- `ex-06-custom-fetch.jsx`: Criando um hook de API (Nível Sênior).

## 🚀 Como Usar

Esses arquivos são componentes React válidos (`.jsx`).
Você pode copiá-los para dentro de um projeto Vite (`src/App.jsx`) para vê-los funcionando.

```bash
# Criar projeto para testar
npm create vite@latest teste-react -- --template react
cd teste-react
npm install
npm run dev
```

---
*Feito por João Ryan.*
