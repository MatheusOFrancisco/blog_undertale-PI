var database = require("../database/config")

function buscarComentarioRecente() {
    var instrucaoSql = `
        SELECT c.pk_usuario, u.nome, c.comentario, CONCAT(DAY(c.dt_postagem), " / ", MONTH(c.dt_postagem), " / ", YEAR(c.dt_postagem)) AS 'dt_postagem'
        FROM comentario AS c
        JOIN usuario AS u
        ON c.pk_usuario = u.id
        ORDER BY c.dt_postagem;
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarComentarioUsuario(id) {
    var instrucaoSql = `
        SELECT c.pk_usuario, u.nome, c.comentario, CONCAT(DAY(c.dt_postagem), " / ", MONTH(c.dt_postagem), " / ", YEAR(c.dt_postagem)) AS 'dt_postagem'
        FROM comentario AS c
        JOIN usuario AS u
        ON c.pk_usuario = u.id
        WHERE u.id = ${id}
        ORDER BY c.dt_postagem DESC;
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarComentarioAntigo() {
    var instrucaoSql = `
        SELECT c.pk_usuario, u.nome, c.comentario, CONCAT(DAY(c.dt_postagem), " / ", MONTH(c.dt_postagem), " / ", YEAR(c.dt_postagem)) AS 'dt_postagem'
        FROM comentario AS c
        JOIN usuario AS u
        ON c.pk_usuario = u.id
        ORDER BY c.dt_postagem;
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarFrequente() {
    var instrucaoSql = `
        SELECT p.nome AS personagem, COUNT(c.id) AS quantidade_mencoes
        FROM personagem AS p
        JOIN comentario AS c
        ON c.comentario LIKE CONCAT('%', p.nome, '%')
        GROUP BY p.id, p.nome
        ORDER BY quantidade_mencoes DESC LIMIT 1;
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function publicarComentario(id, comentario) {
    var instrucaoSql = `
        INSERT INTO comentario VALUES
        (inserirComentario() + 1, "${comentario}", NOW(), ${id});
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    buscarComentarioRecente,
    buscarComentarioUsuario,
    buscarComentarioAntigo,
    buscarFrequente,
    publicarComentario
};