const express = require("express");
const router = express.Router();
const { menuController } = require("../controllers");
const { authenticateToken, authorizeRole } = require("../middlewares/auth");

router.get("/", menuController.getMenuItems);

router.post("/", authenticateToken, authorizeRole("owner"), menuController.createMenuItem);
router.put("/:id", authenticateToken, authorizeRole("owner"), menuController.updateMenuItem);
router.delete("/:id", authenticateToken, authorizeRole("owner"), menuController.deleteMenuItem);

module.exports = router;