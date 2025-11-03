// const express = require("express");
// const Lead = require("../models/Lead");
// const router = express.Router();

// // ✅ VERIFY WEBHOOK
// router.get("/", (req, res) => {
//   const VERIFY_TOKEN = "rahul_fb_token"; // Change this to your secret
//   const mode = req.query["hub.mode"];
//   const token = req.query["hub.verify_token"];
//   const challenge = req.query["hub.challenge"];

//   if (mode === "subscribe" && token === VERIFY_TOKEN) {
//     console.log("✅ WEBHOOK_VERIFIED");
//     res.status(200).send(challenge);
//   } else {
//     res.sendStatus(403);
//   }
// });

// // ✅ RECEIVE LEADS (FACEBOOK / INSTAGRAM)
// router.post("/", async (req, res) => {
//   try {
//     const body = req.body;

//     if (body.object === "page") {
//       for (const entry of body.entry) {
//         for (const change of entry.changes) {
//           if (change.field === "leadgen") {
//             const leadgen_id = change.value.leadgen_id;
//             const form_id = change.value.form_id;
//             const page_id = change.value.page_id;
//             const platform = change.value.platform || "facebook"; // Sometimes 'instagram'

//             console.log(`📩 New ${platform} lead received`);

//             // ✅ Fetch lead details from Graph API
//             const axios = require("axios");
//             const PAGE_ACCESS_TOKEN = process.env.PAGE_ACCESS_TOKEN;

//             const leadResponse = await axios.get(
//               `https://graph.facebook.com/v19.0/${leadgen_id}?access_token=${PAGE_ACCESS_TOKEN}`
//             );

//             const leadData = leadResponse.data.field_data || [];

//             // Convert Meta lead data array → object
//             const leadInfo = {};
//             leadData.forEach(f => (leadInfo[f.name] = f.values?.[0] || ""));

//             // ✅ Save to MongoDB
//             const newLead = new Lead({
//               name: leadInfo.full_name || leadInfo.name || "Unknown",
//               contact: leadInfo.phone_number || "",
//               email: leadInfo.email || "",
//               service: leadInfo.service || "",
//               message: leadInfo.message || "",
//               source: platform.toLowerCase(), // facebook / instagram
//               form_id: form_id,
//               lead_id: leadgen_id,
//             });

//             await newLead.save();

//             // ✅ Emit realtime to frontend
//             req.io.emit("new-lead", newLead);

//             console.log("✅ Lead saved:", newLead.name);
//           }
//         }
//       }
//       res.sendStatus(200);
//     } else {
//       res.sendStatus(404);
//     }
//   } catch (err) {
//     console.error("❌ Webhook error:", err.message);
//     res.sendStatus(500);
//   }
// });

// module.exports = router;
