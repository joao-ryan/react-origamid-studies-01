import React from 'react';

/**
 * 05. Propriedades (Props)
 *
 * Props são como os "argumentos" da função componente.
 * É assim que passamos dados de Pai para Filho.
 */

// Recebendo props (desestruturando direto é mais clean)
const Titulo = ({ texto, cor = "black" }) => {
  return <h1 style={{ color: cor }}>{texto}</h1>;
};

// Children: Uma prop especial. É o conteúdo DENTRO da tag.
const Caixa = ({ children }) => {
  return (
    <div style={{ border: "1px solid red", padding: "10px" }}>
      {children}
    </div>
  );
};

const Form = () => {
  // Props com Spread (...)
  const inputProps = { type: "text", placeholder: "Email" };

  return <input {...inputProps} />;
};

const App = () => {
  return (
    <div>
      <Titulo texto="Meu Titulo" cor="blue" />
      <Titulo texto="Titulo Vermelho" cor="red" />

      <Caixa>
        <p>Eu sou um filho (children) da caixa!</p>
        <button>Botão</button>
      </Caixa>

      <Form />
    </div>
  );
};

export default App;
