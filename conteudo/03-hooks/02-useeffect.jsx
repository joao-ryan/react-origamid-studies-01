import React, { useState, useEffect } from 'react';

/**
 * 02. useEffect (Efeito Colateral)
 *
 * Executa código em momentos específicos do ciclo de vida:
 * - Quando o componente nasce (Mount)
 * - Quando ele atualiza (Update)
 * - Quando ele morre (Unmount)
 */

const App = () => {
  const [count, setCount] = useState(0);

  // 1. Array vazio []: Roda APENAS no inicio (Mount)
  useEffect(() => {
    console.log("O componente apareceu na tela!");
  }, []);

  // 2. Com Dependências [count]: Roda no inicio E quando 'count' mudar
  useEffect(() => {
    console.log("Count mudou para:", count);
    document.title = "Total: " + count;
  }, [count]);

  // 3. Sem Array: Roda TODA VEZ que o componente atualiza (Cuidado!)
  useEffect(() => {
    console.log("Renderizou");
  });

  return <button onClick={() => setCount(count + 1)}>{count}</button>;
};

// 4. Limpeza (Cleanup) - Unmount
const Modal = () => {
  useEffect(() => {
    function handleScroll() {
      console.log("Scrollando...");
    }

    window.addEventListener("scroll", handleScroll);

    // O return é executado quando o componente some.
    // Essencial para remover eventos e limpar timers!
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return <div>Sou um Modal de Scroll</div>;
};

export default App;
