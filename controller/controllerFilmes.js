/*****************
 * Objetivo: Criar os retornos e filtros de busca
 * ************** */
const filmesDAO = require('../model/DAO/filmesDAO.js');

// retorna todos os filmes
const getFilmes = async function () {

    let dadosFilmes = await filmesDAO.selectAllFilmes();

    if (dadosFilmes) {
        return {
            count: dadosFilmes.length,
            filmes: dadosFilmes
        };
    }

    return false;
}

// busca filme por ID
const getFilmeById = async function (id) {

    if (id == '' || id == undefined || isNaN(id)) {
        return false;
    }

    let dadosFilme = await filmesDAO.selectByIdFilme(id);

    if (dadosFilme && dadosFilme.length > 0) {
        return dadosFilme[0];
    }

    return false;
}

// filtra filmes por nome ou sinopse
const getFilmesByFiltro = async function (nome) {

    if (nome == '' || nome == undefined) {
        return false;
    }

    let dadosFilmes = await filmesDAO.selectByFiltro(nome);

    if (dadosFilmes && dadosFilmes.length > 0) {
        return {
            count: dadosFilmes.length,
            filmes: dadosFilmes
        };
    }

    return false;
}

module.exports = {
    getFilmes,
    getFilmeById,
    getFilmesByFiltro
}