const express= require("express");
const {handleGenerateNewShortUrl, handleGetShortIdUrl, handleAnalytics} = require("../controller/url");

const router = express.Router();

router.post("/", handleGenerateNewShortUrl);

router.get("/:shortId", handleGetShortIdUrl);

router.get("/analytics/:shortId", handleAnalytics);

module.exports = router;

