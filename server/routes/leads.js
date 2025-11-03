// const express = require("express");
// const router = express.Router();
// const Lead = require("../models/Lead");
// const Joi = require("joi");

// const leadSchema = Joi.object({
//   name: Joi.string().required(),
//   contact: Joi.string().required(),
//   email: Joi.string().allow(""),
//   service: Joi.string().required(),
//   message: Joi.string().allow(""),
// });

// router.post("/", async (req, res) => {
//   const { error } = leadSchema.validate(req.body);
//   if (error) return res.status(400).json({ error: error.details[0].message });

//   try {
//     const lead = new Lead(req.body);
//     const saved = await lead.save();

//     // Emit socket event
//     req.io.emit("new-lead", saved);

//     res.json({ success: true, lead: saved });
//   } catch (err) {
//     res.status(500).json({ error: "Server error" });
//   }
// });

// router.get("/", async (req, res) => {
//   try {
//     const leads = await Lead.find().sort({ createdAt: -1 });
//     res.json(leads);
//   } catch (err) {
//     res.status(500).json({ error: "Server error" });
//   }
// });

// module.exports = router;


// const express = require("express");
// const router = express.Router();
// const Lead = require("../models/Lead");
// const Joi = require("joi");

// // ✅ Joi validation for website leads
// const leadSchema = Joi.object({
//   name: Joi.string().required(),
//   contact: Joi.string().required(),
//   email: Joi.string().allow(""),
//   service: Joi.string().required(),
//   message: Joi.string().allow(""),
// });

// // ✅ 1️⃣ Facebook Webhook Verification
// router.get("/webhook", (req, res) => {
//   const VERIFY_TOKEN = "newtest"; // use same as in FB app
//   const mode = req.query["hub.mode"];
//   const token = req.query["hub.verify_token"];
//   const challenge = req.query["hub.challenge"];

//   if (mode && token === VERIFY_TOKEN) {
//     console.log("✅ Facebook Webhook Verified!");
//     res.status(200).send(challenge);
//   } else {
//     console.log("❌ Webhook Verification Failed!");
//     res.sendStatus(403);
//   }
// });

// // ✅ 2️⃣ Webhook Receiver (Facebook, Instagram, Website)
// router.post("/webhook", async (req, res) => {
//   try {
//     console.log("📥 Webhook Triggered");
//     const body = req.body;

//     // ✅ CASE 1: Meta (Facebook / Instagram)
//     if (body.entry && Array.isArray(body.entry)) {
//       for (const entry of body.entry) {
//         for (const change of entry.changes || []) {
//           if (change.field === "leadgen") {
//             const leadId = change.value.leadgen_id;
//             const pageId = change.value.page_id?.toString() || "";
//             let source = "facebook";

//             if (pageId.startsWith("1784")) {
//               source = "instagram";
//             }

//             console.log(`📢 Lead received from ${source.toUpperCase()}`);
//             console.log("📦 Lead ID:", leadId);

//             // ⚙️ Save in DB
//             const lead = new Lead({
//               name: "Meta Lead",
//               contact: "N/A",
//               email: "",
//               service: source,
//               message: `Lead ID: ${leadId}`,
//             });
//             const saved = await lead.save();

//             // ⚡ Emit socket event
//             req.io.emit("new-lead", saved);
//           }
//         }
//       }

//       return res.status(200).send("✅ Meta Lead received");
//     }

//     // ✅ CASE 2: Website form submission
//     else if (body.name && body.contact && body.service) {
//       console.log("🌐 Website Lead Received:", body);

//       const { error } = leadSchema.validate(body);
//       if (error) {
//         console.log("❌ Validation Error:", error.details[0].message);
//         return res.status(400).json({ error: error.details[0].message });
//       }

//       const lead = new Lead(body);
//       const saved = await lead.save();

//       req.io.emit("new-lead", saved);
//       return res.json({ success: true, lead: saved });
//     }

//     // ❌ CASE 3: Unknown Payload
//     else {
//       console.log("⚠️ Unknown Payload Structure:", body);
//       return res.status(400).send("Invalid lead data");
//     }
//   } catch (err) {
//     console.error("❌ Webhook Error:", err.message);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // ✅ 3️⃣ Fetch all leads
// router.get("/", async (req, res) => {
//   try {
//     const leads = await Lead.find().sort({ createdAt: -1 });
//     res.json(leads);
//   } catch (err) {
//     res.status(500).json({ error: "Server error" });
//   }
// });

// module.exports = router;






// const express = require("express");
// const router = express.Router();
// const Lead = require("../models/Lead");
// const Joi = require("joi");
// const axios = require("axios");

// // ✅ Facebook Config
// const FORM_ID = "2081923369217971"; // <-- apna Facebook Lead Form ID daal
// const ACCESS_TOKEN = "EAALprjpuKK0BPZCsvM6UZC9GPqrPVoAcQyrnrTtY9ZCBWfIJeLZAJGKKswG9V1HKCFzZBEHMuUosWdCl7aWbS56yw73LbwUgs7USTOs6IUL9gWdQ2o0X5nfyC9pow642lzaekIEhFZAqRZAkdEPAOHXwZAxTSkJzOrIZAKd4zyjvlkFArZCUjI5GoqPxMmpdJdyNOngYZAnz3bsjb9eGc9e6d45ZAgt8Lag1juYclDnvp6oZD";

// let lastFetchedIds = new Set();

// // ✅ Joi validation for website leads
// const leadSchema = Joi.object({
//   name: Joi.string().required(),
//   contact: Joi.string().required(),
//   email: Joi.string().allow(""),
//   service: Joi.string().required(),
//   message: Joi.string().allow(""),
// });

// // ✅ Function to fetch Facebook Leads
// async function fetchFacebookLeads(io) {
//   try {
//     const url = `https://graph.facebook.com/v19.0/${FORM_ID}/leads?access_token=${ACCESS_TOKEN}`;
//     const response = await axios.get(url);

//     const leads = response.data.data || [];

//     for (const lead of leads) {
//       // Skip already fetched leads
//       if (lastFetchedIds.has(lead.id)) continue;
//       lastFetchedIds.add(lead.id);

//       // Extract lead field data
//       const data = lead.field_data.reduce((acc, field) => {
//         acc[field.name.toLowerCase()] = field.values[0];
//         return acc;
//       }, {});

//       const newLead = new Lead({
//         name: data.full_name || "Unknown",
//         contact: data.phone || "N/A",
//         email: data.email || "",
//         service: "Facebook Lead Form",
//         message: `Lead ID: ${lead.id}`,
//         source: "facebook",
//       });

//       await newLead.save();
//       io.emit("new-lead", newLead);

//       console.log(`✅ New Facebook Lead Saved: ${newLead.name}`);
//     }
//   } catch (err) {
//     console.error("❌ Error fetching Facebook leads:", err.message);
//   }
// }

// // ✅ Start Polling every 2 seconds
// function startLeadPolling(io) {
//   console.log("⏱️ Auto-fetching Facebook leads every 2s...");
//   setInterval(() => fetchFacebookLeads(io), 2000);
// }

// // ✅ Website Lead Submission API
// router.post("/", async (req, res) => {
//   try {
//     const { error } = leadSchema.validate(req.body);
//     if (error) return res.status(400).json({ error: error.details[0].message });

//     const lead = new Lead({
//       ...req.body,
//       source: "website",
//     });

//     const saved = await lead.save();
//     req.io.emit("new-lead", saved);

//     res.json({ success: true, lead: saved });
//   } catch (err) {
//     console.error("❌ Error saving website lead:", err.message);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // ✅ Manual GET: Fetch All Leads from MongoDB
// router.get("/", async (req, res) => {
//   try {
//     const leads = await Lead.find().sort({ createdAt: -1 });
//     res.json(leads);
//   } catch (err) {
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // ✅ Manual Test API: Fetch directly from Facebook (for debugging)
// router.get("/test-fetch", async (req, res) => {
//   try {
//     const response = await axios.get(
//       `https://graph.facebook.com/v19.0/${FORM_ID}/leads?access_token=${ACCESS_TOKEN}`
//     );
//     res.json(response.data);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });



// module.exports = { router, startLeadPolling };


const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");
const Joi = require("joi");
const axios = require("axios");
const ExcelJS = require("exceljs");
const PDFDocument = require("pdfkit");

// ✅ Facebook Config
const FORM_ID = "2081923369217971"; // <-- apna Facebook Lead Form ID daal
const ACCESS_TOKEN = "EAALprjpuKK0BPZCsvM6UZC9GPqrPVoAcQyrnrTtY9ZCBWfIJeLZAJGKKswG9V1HKCFzZBEHMuUosWdCl7aWbS56yw73LbwUgs7USTOs6IUL9gWdQ2o0X5nfyC9pow642lzaekIEhFZAqRZAkdEPAOHXwZAxTSkJzOrIZAKd4zyjvlkFArZCUjI5GoqPxMmpdJdyNOngYZAnz3bsjb9eGc9e6d45ZAgt8Lag1juYclDnvp6oZD";

let lastFetchedIds = new Set();

// ✅ Joi validation for website leads
const leadSchema = Joi.object({
  name: Joi.string().required(),
  contact: Joi.string().required(),
  email: Joi.string().allow(""),
  service: Joi.string().required(),
  message: Joi.string().allow(""),
});

// ✅ Fetch Facebook Leads every 2s
async function fetchFacebookLeads(io) {
  try {
    const url = `https://graph.facebook.com/v19.0/${FORM_ID}/leads?access_token=${ACCESS_TOKEN}`;
    const response = await axios.get(url);
    const leads = response.data.data || [];

    for (const lead of leads) {
      if (lastFetchedIds.has(lead.id)) continue;
      lastFetchedIds.add(lead.id);

      const data = lead.field_data.reduce((acc, field) => {
        acc[field.name.toLowerCase()] = field.values[0];
        return acc;
      }, {});

      const newLead = new Lead({
        name: data.full_name || "Unknown",
        contact: data.phone || "N/A",
        email: data.email || "",
        service: "Facebook Lead Form",
        message: `Lead ID: ${lead.id}`,
        source: "facebook",
      });

      await newLead.save();
      io.emit("new-lead", newLead);
      console.log(`✅ New Facebook Lead Saved: ${newLead.name}`);
    }
  } catch (err) {
    console.error("❌ Error fetching Facebook leads:", err.message);
  }
}

function startLeadPolling(io) {
  console.log("⏱️ Auto-fetching Facebook leads every 2s...");
  setInterval(() => fetchFacebookLeads(io), 2000);
}

// ✅ Website Lead Submission
router.post("/", async (req, res) => {
  try {
    const { error } = leadSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const lead = new Lead({
      ...req.body,
      source: "website",
    });

    const saved = await lead.save();
    req.io.emit("new-lead", saved);

    res.json({ success: true, lead: saved });
  } catch (err) {
    console.error("❌ Error saving website lead:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Fetch All Leads
router.get("/", async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Convert Lead (conversion tracking)
router.put("/convert/:id", async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status: "converted" },
      { new: true }
    );
    res.json({ success: true, lead });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Excel Report (Meta + Website)
router.get("/download/excel", async (req, res) => {
  try {
    const leads = await Lead.find({
      source: { $in: ["facebook", "website"] },
    });

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Leads Report");

    sheet.columns = [
      { header: "Name", key: "name" },
      { header: "Contact", key: "contact" },
      { header: "Email", key: "email" },
      { header: "Service", key: "service" },
      { header: "Source", key: "source" },
      { header: "Status", key: "status" },
      { header: "Created At", key: "createdAt" },
    ];

    leads.forEach((lead) => sheet.addRow(lead));

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader("Content-Disposition", "attachment; filename=leads_report.xlsx");

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ PDF Report (Meta + Website)
router.get("/download/pdf", async (req, res) => {
  try {
    const leads = await Lead.find({
      source: { $in: ["facebook", "website"] },
    });

    const doc = new PDFDocument({ margin: 30 });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=leads_report.pdf");

    doc.fontSize(18).text("Leads Report (Meta + Website)", { align: "center" });
    doc.moveDown();

    leads.forEach((lead, i) => {
      doc
        .fontSize(12)
        .text(
          `${i + 1}. ${lead.name} | ${lead.contact} | ${lead.email} | ${lead.source} | ${lead.status}`
        );
      doc.moveDown(0.5);
    });

    doc.pipe(res);
    doc.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Manual Test: Fetch directly from Facebook
router.get("/test-fetch", async (req, res) => {
  try {
    const response = await axios.get(
      `https://graph.facebook.com/v19.0/${FORM_ID}/leads?access_token=${ACCESS_TOKEN}`
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = { router, startLeadPolling };
