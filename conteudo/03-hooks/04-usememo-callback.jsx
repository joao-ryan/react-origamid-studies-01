import React, { useMemo, useCallback, useState } from 'react';

/**
 * 04. useMemo e useCallback (Performance)
 *
 * O React recria tudo dentro da função a cada render.
 * Esses hooks 'memorizam' valores e funções para evitar processamento inútil.
 */

const App = () => {
  const [contador, setContador] = useState(0);

  // --- useMemo ---
  // Memoriza um VALOR de retorno.
  // Só recalcula se [contador] mudar.
  const operacaoLenta = useMemo(() => {
    let total = 0;
    // Simulando peso
    for (let i = 0; i < 100000; i++) total += i;
    return total + contador;
  }, [contador]);


  // --- useCallback ---
  // Memoriza a FUNÇÃO em si.
  // Essencial para passar funções para componentes filhos, evitando que eles
  // renderizem a toa só porque a função foi recriada.
  const handleClick = useCallback(() => {
    setContador((c) => c + 1);
  }, []); // Array vazio = essa função nunca muda na memória

  return (
    <div>
      <h1>{operacaoLenta}</h1>
      <button onClick={handleClick}>Aumentar</button>
    </div>
  );
};

export default App;
