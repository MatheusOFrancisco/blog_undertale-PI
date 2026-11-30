var express = require("express");
var router = express.Router();

var infoController = require("../controllers/infoController");

router.get("/alma/:idResultado", function (req, res) {
    infoController.buscarAlma(req, res);
});

router.get("/posi/:idResultado", function (req, res) {
    infoController.buscarPosi(req, res);
});

router.get("/info/:idResultado", function (req, res) {
    infoController.buscarInfo(req, res);
});

module.exports = router;