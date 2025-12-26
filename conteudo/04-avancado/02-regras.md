# Regras dos Hooks 📜

Para o React funcionar sem explodir, siga estas duas regras de ouro:

## 1. Top Level Only (Apenas no Topo)
Nunca chame hooks dentro de loops (`for`), condições (`if`) ou funções aninhadas.
Eles devem estar sempre na raiz da sua função componente.

### ❌ Errado:
```javascript
if (ativo) {
  useEffect(() => {}); // O React vai se perder na ordem das chamadas!
}
```

### ✅ Correto:
```javascript
useEffect(() => {
  if (ativo) { ... }
});
```

## 2. Apenas em Funções React
Não chame hooks em funções JavaScript comuns.
Chame-os apenas em:
- Conponentes Funcionais React
- Outros Custom Hooks
