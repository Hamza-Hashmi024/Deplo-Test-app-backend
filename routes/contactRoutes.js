// routes/contactRoutes.js
const express = require("express");
const router = express.Router();
const { saveContact, getContacts } = require("../Controller/ContactController");

router.post("/", saveContact);
router.get("/", getContacts);

module.exports = router;
