import React, { useState, useEffect } from 'react';

// EXERCÍCIO 06 (Custom Hook useFetch):
// Crie um hook que receba uma URL e retorne { data, loading, error }.
// Use-o para puxar dados.

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(url);
        if (!response.ok) throw new Error('Erro ao puxar dados');

        const json = await response.json();
        setData(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [url]);

  return { data, loading, error };
};

const App = () => {
  const { data, loading, error } = useFetch('https://ranekapi.origamid.dev/json/api/produto/notebook');

  if (loading) return <p>Carregando...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!data) return null;

  return (
    <div>
      <h1>{data.nome}</h1>
      <p>Status: Produto carregado com Hook Customizado!</p>
    </div>
  );
};

export default App;
