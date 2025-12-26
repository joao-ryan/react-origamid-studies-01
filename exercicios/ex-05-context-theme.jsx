import React, { useState, createContext, useContext } from 'react';

// EXERCÍCIO 05 (Theme Switcher):
// 1. Crie um contexto 'ThemeContext'.
// 2. O Provider deve ter um estado 'tema' ('light' ou 'dark') e função para trocar.
// 3. Consuma esse contexto em um botão que muda de cor.

const ThemeContext = createContext();

const App = () => {
  const [tema, setTema] = useState('light');

  function toggleTema() {
    setTema(tema === 'light' ? 'dark' : 'light');
  }

  return (
    <ThemeContext.Provider value={{ tema, toggleTema }}>
      {/* O app inteiro estaria aqui */}
      <Header />
      <Box />
    </ThemeContext.Provider>
  );
};

// Componente Filho 1
const Header = () => {
  const { tema } = useContext(ThemeContext);
  return <h1>Tema Atual: {tema}</h1>;
};

// Componente Filho 2
const Box = () => {
  const { tema, toggleTema } = useContext(ThemeContext);

  return (
    <div style={{
      background: tema === 'light' ? '#fff' : '#333',
      color: tema === 'light' ? '#000' : '#fff',
      padding: '20px',
      border: '1px solid black'
    }}>
      <p>Box de Conteúdo</p>
      <button onClick={toggleTema}>Mudar Tema</button>
    </div>
  );
};

export default App;
