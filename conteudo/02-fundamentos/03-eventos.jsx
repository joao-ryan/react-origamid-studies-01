import React from 'react';

/**
 * 03. Eventos
 *
 * No HTML: onclick="funcao()"
 * No React: onClick={funcao} (CamelCase e passa a função, não executa!)
 */

const App = () => {

  // O primeiro argumento é sempre o evento (event)
  function handleClick(event) {
    console.log("Clicou!");
    console.log(event.target); // Elemento clicado
  }

  function handleScroll(event) {
    console.log(event);
  }

  return (
    <div onScroll={handleScroll} style={{ height: '200px', overflow: 'scroll' }}>
      <button onClick={handleClick}>Clique em mim</button>

      {/* Função Anônima Inline (Bom para coisas simples) */}
      <button onClick={() => alert("Oi!")}>
        Alerta
      </button>
    </div>
  );
};

export default App;
