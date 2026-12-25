const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth");

const {
    createApplication,
    getApplications,
    getApplication,
    updateApplication,
    deleteApplication
} = require("../controllers/applicationController");

router.use(protect);

router.post("/", createApplication);

router.get("/", getApplications);

router.get("/:id", getApplication);

router.put("/:id", updateApplication);

router.delete("/:id", deleteApplication);

module.exports = router;