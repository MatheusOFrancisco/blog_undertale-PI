var database = require("../database/config")

function buscarAlma(nomePersonagem) {
    var instrucaoSql = `
        SELECT
            a.nome AS alma,
            COUNT(r.fk_alma) AS quantidade
        FROM resultado_quiz AS r
        JOIN alma AS a
            ON a.id = r.fk_alma
        JOIN personagem AS p
            ON p.id = r.fk_personagem
        WHERE p.nome = '${nomePersonagem}'
        GROUP BY a.id, a.nome
        ORDER BY quantidade DESC;
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarPosi() {
    var instrucaoSql = `
        SELECT
        COUNT(r.fk_personagem) AS contador,
        p.nome AS personagem,

        (
            SELECT a.nome
            FROM resultado_quiz AS rq
            JOIN alma AS a
                ON a.id = rq.fk_alma
            WHERE rq.fk_personagem = r.fk_personagem
            GROUP BY rq.fk_alma, a.nome
            ORDER BY COUNT(rq.fk_alma) DESC
            LIMIT 1
        ) AS alma_mais_comum

        FROM resultado_quiz AS r
        JOIN personagem AS p
            ON p.id = r.fk_personagem

        GROUP BY r.fk_personagem, p.nome
        ORDER BY contador DESC;
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarInfo(idResultado) {
    var instrucaoSql = `
        SELECT r.id, a.nome AS nome_alma, p.nome, r.determinacao, r.bravura, r.justica, r.paciencia, r.bondade, r.perseveranca, r.integridade FROM resultado_quiz AS r
        JOIN personagem AS p
        ON p.id = r.fk_personagem
        JOIN alma AS a
        ON a.id = r.fk_alma
        WHERE r.id = ${idResultado};
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    buscarInfo,
    buscarPosi,
    buscarAlma
};