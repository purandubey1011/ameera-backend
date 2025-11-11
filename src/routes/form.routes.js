let express = require("express");
let router = express.Router();
const { homepage,contactFormData} = require("../controllers/form.controllers.js");

// home route
router.route("/").get(homepage)

router.route("/contact-us").post(contactFormData);

module.exports = router;