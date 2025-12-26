import React, { useState, useEffect } from 'react';

/**
 * 01. Custom Hooks (Hooks Personalizados)
 *
 * Se você repete uma lógica (ex: fetch, form, localStorage) em vários componentes,
 * crie seu próprio hook!
 *
 * Regra: O nome deve começar com 'use' (ex: useFetch).
 */

// Este hook salva o valor no LocalStorage automaticamente
const useLocalStorage = (key, inicial) => {
  const [state, setState] = useState(() => {
    const local = window.localStorage.getItem(key);
    return local ? local : inicial;
  });

  useEffect(() => {
    window.localStorage.setItem(key, state);
  }, [key, state]);

  return [state, setState]; // Retorna igual ao useState
};

const App = () => {
  const [produto, setProduto] = useLocalStorage('produto', '');

  return (
    <React.Fragment>
      <p>Produto salvo no storage: {produto}</p>
      <button onClick={() => setProduto('Notebook')}>Salvar Notebook</button>
      <button onClick={() => setProduto('Smartphone')}>Salvar Smartphone</button>
    </React.Fragment>
  );
};

export default App;
