import React, { useState, useEffect } from 'react';

// EXERCÍCIO 04:
// 1. Puxe dados da API: https://ranekapi.origamid.dev/json/api/produto/notebook
// 2. Mostre o Nome e o Preço na tela enquanto carrega.
// 3. Use um botão para puxar outro produto: 'smartphone'.

const App = () => {
  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(false);
  const [produto, setProduto] = useState('notebook');

  useEffect(() => {
    // Função ASSÍNCRONA dentro do efeito
    async function fetchProduto() {
      setLoading(true);
      const response = await fetch(`https://ranekapi.origamid.dev/json/api/produto/${produto}`);
      const json = await response.json();
      setDados(json);
      setLoading(false);
    }

    fetchProduto();
  }, [produto]); // Roda sempre que 'produto' mudar!

  return (
    <div>
      <button style={{ margin: '10px' }} onClick={() => setProduto('notebook')}>Notebook</button>
      <button style={{ margin: '10px' }} onClick={() => setProduto('smartphone')}>Smartphone</button>

      {loading && <p>Carregando...</p>}

      {!loading && dados && (
        <div>
          <h1>{dados.nome}</h1>
          <p>R$ {dados.preco}</p>
        </div>
      )}
    </div>
  );
};

export default App;
