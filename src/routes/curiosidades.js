var express = require("express");
var router = express.Router();

var curiosidadeController = require("../controllers/curiosidadeController");

router.get("/curiosidade/:idCuriosidade", function (req, res) {
    curiosidadeController.buscarCuriosidade(req, res);
});

module.exports = router;