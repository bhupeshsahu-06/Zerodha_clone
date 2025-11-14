const AuthController = require("../Controllers/AuthController");
const {userVerification} = require("../Middlewares/AuthMiddleware")
const router = require("express").Router();
const authMiddleware = require("../Middlewares/AuthMiddleware");
const { signup, login } = AuthController;

router.post("/signup", signup);
router.post('/login', login);
router.get("/", authMiddleware, (req, res) => {
    res.json({ success: true, user: req.user });
  });

module.exports = router;