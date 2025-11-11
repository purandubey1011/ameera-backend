const { catchAsyncErrors } = require("../middlewares/catchAsyncErrors.js")
const Contact = require("../models/ContactSchema.js");

// home page tasting 
exports.homepage = catchAsyncErrors(async (req, res, next) => {
    res.status(200).json({
        success: true,
        message: "Welcome to ameera"
    })
})


exports.contactFormData = catchAsyncErrors(async (req, res, next) => {
  try {
    const { name, mobile, email, company, enquiry } = req.body;

    // ✅ Validate required fields
    if (!name || !mobile || !email || !enquiry) {
      return res.status(400).json({
        error: "All fields (name, mobile, email, enquiry) are required.",
      });
    }

    const contactData = { name, mobile, email, company, enquiry };

    const newForm = new Contact(contactData);
    await newForm.save();

    // ✅ Final response
    return res.status(200).json({
      message: "Form submitted successfully and email sent.",
      data: contactData,
    });
  } catch (err) {
    console.error("Contact form error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

