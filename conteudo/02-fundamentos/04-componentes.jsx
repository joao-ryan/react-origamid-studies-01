import React from 'react';

/**
 * 04. Componentes
 *
 * O React é baseado na composição de pequenos blocos isolados.
 * Um componente é apenas uma função que retorna JSX.
 */

// Componente Funcional (Moderno)
const Header = () => {
  return (
    <header>
      <h1>Meu Site</h1>
      <nav><a href="#">Link</a></nav>
    </header>
  );
};

const Footer = () => {
  return <footer>Isso é um rodapé.</footer>;
};


// Componente Principal
const App = () => {
  return (
    // Fragment (<>...</>): Envolve elementos sem criar uma div extra no HTML
    <>
      <Header />
      <main>
        <p>Conteúdo principal do site.</p>
        <Header /> {/* Reutilizando! */}
      </main>
      <Footer />
    </>
  );
};

export default App;
