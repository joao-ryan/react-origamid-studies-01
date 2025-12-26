/**
 * JavaScript para React ⚛️
 *
 * Você não precisa saber 100% de JS para começar React,
 * mas precisa dominar estes 5 conceitos:
 */

// 1. Arrow Functions
// Sintaxe curta, essencial pois componentes React são funções!
const App = () => {
    return "Sou um componente!";
};

// 2. Destructuring (Desestruturação)
// Usado o tempo todo para pegar 'props'.
const pessoa = { nome: "Ryan", idade: 25 };
const { nome } = pessoa; // Cria var 'nome' com valor "Ryan"

function mostrarNome({ nome }) {
    console.log(nome);
}

// 3. Spread Operator (...)
// Essencial para atualizar estado (State) de objetos e arrays (Imutabilidade).
const numeros = [1, 2, 3];
const novosNumeros = [...numeros, 4]; // [1, 2, 3, 4]
// numeros.push(4) -> ERRADO NO REACT (Muda o original)

// 4. Map (e Filter)
// O 'for' não funciona dentro do JSX. Usamos map para renderizar listas.
const precos = [10, 20, 30];
const listaPrecos = precos.map(preco => `R$ ${preco}`);

// 5. Módulos (Import / Export)
// export default App; -> import App from './App';
// export const Button; -> import { Button } from './Button';
