import React, { useState } from 'react';

/**
 * 01. useState (Estado)
 *
 * O React não sabe quando uma variável muda.
 * Para a tela atualizar (re-renderizar), precisamos usar o Estado.
 */

const App = () => {
  // [valor, funçãoParaMudar] = useState(valorInicial)
  const [ativo, setAtivo] = React.useState(false);
  const [dados, setDados] = React.useState({ nome: "Ryan", idade: 25 });

  function handleClick() {
    // setAtivo muda o valor e avisa o React para redesenhar a tela.
    setAtivo(!ativo);
  }

  function handleIdade() {
    // ATENÇÃO: Objetos são imutáveis.
    // Precisamos espalhar (...) o antigo e mudar só o que queremos.
    setDados({ ...dados, idade: 30 });
  }

  return (
    <div>
      <button onClick={handleClick}>
        {ativo ? "Ativo" : "Inativo"}
      </button>

      <p>{dados.nome}: {dados.idade}</p>
      <button onClick={handleIdade}>Mudar Idade</button>
    </div>
  );
};

export default App;
