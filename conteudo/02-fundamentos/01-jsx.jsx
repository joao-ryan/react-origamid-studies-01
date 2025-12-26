import React from 'react';

/**
 * 01. JSX (JavaScript XML)
 *
 * É uma extensão de sintaxe para JavaScript.
 * Parece HTML, mas tem superpoderes.
 */

const App = () => {
  // 1. Variáveis no JSX
  const nome = "Ryan";
  const titulo = <h1>Olá, {nome}!</h1>; // Usamos chaves {} para JS

  // 2. Class vs ClassName
  // 'class' é palavra reservada do JS. No React usamos 'className'.

  // 3. Estilo Inline
  // É um objeto JS, não string. Propriedades são cameCase.
  const estilo = {
    color: 'blue',
    fontSize: '20px' // font-size vira fontSize
  };

  return (
    <div className="container">
      {titulo}

      <p style={estilo}>
        Editando estilo direto no JSX.
      </p>

      {/* Isso é um comentário no JSX */}

      <label htmlFor="nome">Nome:</label> {/* 'for' vira 'htmlFor' */}
      <input type="text" id="nome" />
    </div>
  );
};

export default App;
