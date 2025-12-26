import React from 'react';

/**
 * 02. JSX Arrays
 *
 * Como renderizar listas de itens? O React não aceita 'for' loops dentro do retorno.
 * A solução é usar o método .map() do array.
 */

const App = () => {
  const filmes = ["Interestelar", "Matrix", "Duna"];

  const livros = [
    { nome: "A Game of Thrones", ano: 1996 },
    { nome: "A Clash of Kings", ano: 1998 },
  ];

  return (
    <ul>
      {/* Array Simples */}
      {filmes.map(filme => (
        // Key é obrigatória para o React organizar a lista!
        <li key={filme}>{filme}</li>
      ))}

      <hr />

      {/* Array de Objetos (Filtrando antes!) */}
      {livros
        .filter(livro => libro.ano >= 1998)
        .map(livro => (
          <li key={livro.nome}>
            {livro.nome} - {livro.ano}
          </li>
        ))
      }
    </ul>
  );
};

export default App;
