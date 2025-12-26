import React from 'react';

// EXERCÍCIO 01:
// Mostre os produtos que custam mais de R$ 1500.

const produtos = [
  { id: 1, nome: 'Notebook', preco: 2500 },
  { id: 2, nome: 'Geladeira', preco: 3000 },
  { id: 3, nome: 'Smartphone', preco: 1500 },
];

const App = () => {
  // Filtre antes de mapear!

  return (
    <section>
      <h1>Produtos Caros</h1>
      <ul>
        {produtos
          .filter(produto => produto.preco > 1500)
          .map(produto => (
            <li key={produto.id}>
              {produto.nome} - R$ {produto.preco}
            </li>
          ))
        }
      </ul>
    </section>
  );
};

export default App;
