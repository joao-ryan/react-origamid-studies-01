import React from 'react';

// EXERCÍCIO 03:
// Crie um contador que começa em 0.
// Botão de + aumenta, botão de - diminui.

const App = () => {
  const [contagem, setContagem] = React.useState(0);

  return (
    <div>
      <button onClick={() => setContagem(contagem - 1)}>-</button>
      <span style={{ margin: "0 10px" }}>{contagem}</span>
      <button onClick={() => setContagem(contagem + 1)}>+</button>
    </div>
  );
};

export default App;
