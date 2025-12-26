import React, { useContext, useState } from 'react';

/**
 * 05. useContext (Estado Global)
 *
 * Permite passar dados para componentes profundos sem "Prop Drilling".
 */

// 1. Criar o Contexto
const UserContext = React.createContext();

// 2. Componente que CONSOME o contexto
const Produto = () => {
  // Usamos o hook para acessar os dados
  const dados = useContext(UserContext);

  return <p>Produto comprado por: {dados.nome}</p>;
};

// 3. Componente que PROVÊ o contexto (Pai)
const App = () => {
  return (
    // Tudo aqui dentro tem acesso ao 'value'
    <UserContext.Provider value={{ nome: "Ryan" }}>
      <Produto />
    </UserContext.Provider>
  );
};

export default App;
