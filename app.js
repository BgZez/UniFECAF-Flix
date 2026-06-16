/***********************
 * Tema: API de filmes - UniFECAF Flix
 ***********************/

const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json()); // substitui o body-parser, já incluso no Express 5

const filmesRoutes = require('./routes/filmesRoutes.js');
app.use(filmesRoutes);

app.listen(8080, function () {
    console.log('API funcionando e aguardando novas requisições na porta 8080');
});
