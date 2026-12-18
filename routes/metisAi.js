const express = require("express");
const metisAiController = require("../controllers/metisAi");
const auth_MW = require("../middlewares/auth");
const upload = require("../middlewares/multer");
const { normalLimiter, aiLimiter } = require("../middlewares/requestLimiter");
const router = express.Router();

router.get("/chat/:chatSessionId", aiLimiter, metisAiController.getChatHistory);
router.get("/chatlist", normalLimiter, auth_MW, metisAiController.loadChatList);
router.post(
  "/chat/create",
  aiLimiter,
  auth_MW,
  metisAiController.createNewChat,
);
router.post(
  "/chat/message/:chatSessionId",
  aiLimiter,
  upload.any(),
  metisAiController.sendMessageStream,
);
router.delete(
  "/deletechat/:chatSessionId",
  aiLimiter,
  auth_MW,
  metisAiController.deleteChat,
);
module.exports = router;
