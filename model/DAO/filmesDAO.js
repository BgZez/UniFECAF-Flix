/**********
 * Objetivo: Arquivo de manipulação do banco (acesso via Prisma)
 **********/

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// listar todos os filmes
const selectAllFilmes = async function () {

    let rsFilmes = await prisma.$queryRaw`SELECT * FROM tbl_filmes`;

    return rsFilmes.length > 0 ? rsFilmes : false;
}

// buscar filme por ID 
const selectByIdFilme = async function (id) {

    let rs = await prisma.$queryRaw`
        SELECT * FROM tbl_filmes WHERE id = ${Number(id)}
    `;

    return rs.length > 0 ? rs : false;
}

// filtrar filmes por nome ou sinopse
const selectByFiltro = async function (nome) {

    let termo = `%${nome}%`;

    let rs = await prisma.$queryRaw`
        SELECT * FROM tbl_filmes
        WHERE nome LIKE ${termo} OR sinopse LIKE ${termo}
    `;

    return rs.length > 0 ? rs : false;
}

module.exports = {
    selectAllFilmes,
    selectByIdFilme,
    selectByFiltro
};