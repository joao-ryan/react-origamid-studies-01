import React, { useRef, useState } from 'react';

/**
 * 03. useRef (Referência)
 *
 * Retorna um objeto mutável { current: ... } que persiste entre renderizações.
 * Diferente do useState, MUDAR O REF NÃO CAUSA RE-RENDER!
 *
 * Usos principais:
 * 1. Acessar elementos reais do DOM (input, video, div).
 * 2. Guardar valores que não precisam atualizar a tela (ex: timers anteriores).
 */

const App = () => {
  const videoRef = useRef(); // Começa undefined
  const inputRef = useRef();

  function handlePlay() {
    // Acessamos o elemento nativo com .current
    videoRef.current.play();
    inputRef.current.focus();
  }

  return (
    <div>
      <video ref={videoRef} src="video.mp4"></video>

      <input ref={inputRef} placeholder="Digitar..." />

      <button onClick={handlePlay}>Play e Focar</button>
    </div>
  );
};

export default App;
