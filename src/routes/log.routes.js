const express = require("express");
const router = express.Router();
const db = require("../services/dynamodb.service");
const { ScanCommand } = require("@aws-sdk/lib-dynamodb");
const { isLoggedIn, isAdmin } = require("../middlewares/auth.middleware");

router.get("/logs", isLoggedIn, isAdmin, async (req, res) => {
    const data = await db.send(new ScanCommand({ TableName: "ProductLogs" }));
    
    const logs = (data.Items || []).sort((a, b) => new Date(b.time) - new Date(a.time));
    
    res.render("logs/index", { logs, user: req.session.user });
});

module.exports = router;
