const express = require('express');
const router = express.Router();
const controllerFilmes = require('../controller/controllerFilmes.js');

// GET - Listar todos os filmes
router.get('/v1/controle-filmes/filme', async function (request, response) {

    let dadosFilmes = await controllerFilmes.getFilmes();

    if (dadosFilmes) {
        response.status(200).json(dadosFilmes);
    } else {
        response.status(404).json({ mensagem: 'Nenhum filme encontrado.' });
    }

});

// GET - Filtrar filmes por nome ou parte do nome/sinopse
// Importante: precisa estar ANTES de /filme/:id quando o path coincide;
// aqui o path é diferente (/filtro/filme), então não há conflito.
router.get('/v1/controle-filmes/filtro/filme', async function (request, response) {

    let nome = request.query.nome;

    if (!nome) {
        return response.status(400).json({ mensagem: 'Informe o parâmetro "nome" na query string.' });
    }

    let dadosFilmes = await controllerFilmes.getFilmesByFiltro(nome);

    
    if (dadosFilmes) {
        response.status(200).json(dadosFilmes);
    } else {
        response.status(404).json({ mensagem: 'Nenhum filme encontrado para esse filtro.' });
    }

});

// GET - Buscar filme por ID
router.get('/v1/controle-filmes/filme/:id', async function (request, response) {

    let id = request.params.id;

    let dadosFilme = await controllerFilmes.getFilmeById(id);

    if (dadosFilme) {
        response.status(200).json(dadosFilme);
    } else {
        response.status(404).json({ mensagem: 'Filme não encontrado.' });
    }

});

module.exports = router;