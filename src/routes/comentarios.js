var express = require("express");
var router = express.Router();

var comentarioController = require("../controllers/comentarioController");

router.post("/publicarComentario", function (req, res) {
    comentarioController.publicarComentario(req, res);
});

router.get("/comentarioRecente/:idComentario", function (req, res) {
    comentarioController.buscarComentarioRecente(req, res);
});

router.post("/buscarComentarioUsuario", function (req, res) {
    comentarioController.buscarComentarioUsuario(req, res);
});

router.get("/comentarioAntigo/:idComentario", function (req, res) {
    comentarioController.buscarComentarioAntigo(req, res);
});

router.get("/comentarioFrequente/:idComentario", function (req, res) {
    comentarioController.buscarFrequente(req, res);
});

module.exports = router;