var infoModel = require("../models/infoModel");

function buscarAlma(req, res) {

    const idReg = req.params.idResultado;

    infoModel.buscarAlma(idReg).then(function (Alma) {
        res.status(200).json(Alma);
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as almas.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarPosi(req, res) {

    const idReg = req.params.idResultado;

    infoModel.buscarPosi(idReg).then(function (posi) {
        res.status(200).json(posi);
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as posis.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarInfo(req, res) {

    const idReg = req.params.idResultado;

    infoModel.buscarInfo(idReg).then(function (info) {
        res.status(200).json(info);
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as infos.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

module.exports = {
    buscarInfo,
    buscarPosi,
    buscarAlma
}