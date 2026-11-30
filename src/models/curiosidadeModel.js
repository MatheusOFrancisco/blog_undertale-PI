var database = require("../database/config")

function buscarCuriosidade() {
    var instrucaoSql = `
        SELECT p.nome, c.curiosidade FROM curiosidade_personagem AS cp
        JOIN personagem AS p
        ON p.id = cp.fk_personagem
        JOIN curiosidade AS c
        ON c.id = cp.fk_curiosidade
        ORDER BY RAND() LIMIT 1;
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    buscarCuriosidade
};