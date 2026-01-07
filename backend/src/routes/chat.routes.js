const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const ctrl = require("../controllers/chat.controller");

router.post("/send", auth, ctrl.sendMessage);

module.exports = router;
