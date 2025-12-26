import React from 'react';

// EXERCÍCIO 02:
// Crie um componente 'Card' que receba 'titulo' e 'texto' via props.
// Use ele duas vezes no App.

const Card = ({ titulo, texto }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "16px", margin: "10px" }}>
      <h3>{titulo}</h3>
      <p>{texto}</p>
    </div>
  );
};

const App = () => {
  return (
    <div>
      <Card titulo="React" texto="Biblioteca JS" />
      <Card titulo="Angular" texto="Framework JS" />
    </div>
  );
};

export default App;
