var comentarioModel = require("../models/comentarioModel");

function buscarComentarioRecente(req, res) {

    const idReg = req.params.idComentario;

    comentarioModel.buscarComentarioRecente(idReg).then(function (resultado) {
        console.log(JSON.stringify(resultado))
        res.status(200).json(resultado);
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar o resultado.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarComentarioUsuario(req, res) {
    // Crie uma variável que vá recuperar os valores do arquivo cadastro.html
    var id = req.body.idServer;

    // Faça as validações dos valores
    if (id == undefined) {
        res.status(400).send("Seu id está undefined!");
    } else {

        comentarioModel.buscarComentarioUsuario(id)
            .then(
                function (resultado) {
                    res.json(resultado);
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log(
                        "\nHouve um erro ao realizar a publicação! Erro: ",
                        erro.sqlMessage
                    );
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }
}

function buscarComentarioAntigo(req, res) {

    const idReg = req.params.idComentario;

    comentarioModel.buscarComentarioAntigo(idReg).then(function (resultado) {
        res.status(200).json(resultado);
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar o resultado.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarFrequente(req, res) {

    const idReg = req.params.idComentario;

    comentarioModel.buscarFrequente(idReg).then(function (resultado) {
        res.status(200).json(resultado);
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar o resultado.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function publicarComentario(req, res) {
    // Crie uma variável que vá recuperar os valores do arquivo cadastro.html
    var id = req.body.idServer;
    var comentario = req.body.comentarioServer;

    // Faça as validações dos valores
    if (id == undefined) {
        res.status(400).send("Seu id está undefined!");
    } else if (comentario == undefined) {
        res.status(400).send("Seu comentario está undefined!");
    } else {

        comentarioModel.publicarComentario(id, comentario)
            .then(
                function (resultado) {
                    res.json(resultado);
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log(
                        "\nHouve um erro ao realizar a publicação! Erro: ",
                        erro.sqlMessage
                    );
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }
}

module.exports = {
    buscarComentarioRecente,
    buscarComentarioUsuario,
    buscarComentarioAntigo,
    buscarFrequente,
    publicarComentario
}