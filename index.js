// config inicial chamar o express vai procurar o módulo
const express = require('express');
const app = express(); // Inicializar o app

// forma de ler JSON - UTILIZAR MIDDLEWARES
app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(express.json());

// rota inicial GET pegar algo do servidor (endpoint)
app.get('/', (req, res) => {
  // mostrar requisição - resposta em JSON
  res.json({ message: 'Oi Express' });
});

// entregar a porta
app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});