const express = require("express");
const router = express.Router();
const {
  createProject,
  getProjectsByOwner,
  getProjectById,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

router.post("/", createProject);
router.get("/", getProjectsByOwner); // ?owner=walletAddress
router.get("/:id", getProjectById);
router.put("/:id", updateProject);
router.delete("/:id", deleteProject);

module.exports = router;
