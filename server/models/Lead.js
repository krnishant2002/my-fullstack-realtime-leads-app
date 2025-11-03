// const mongoose = require("mongoose");

// const LeadSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   contact: { type: String, required: true },
//   email: { type: String },
//   service: { type: String, required: true },
//   message: { type: String },
//   createdAt: { type: Date, default: Date.now },
// });

// module.exports = mongoose.model("Lead", LeadSchema);


// const mongoose = require("mongoose");

// const LeadSchema = new mongoose.Schema({
//   name: { type: String },
//   contact: { type: String },
//   email: { type: String },
//   service: { type: String },
//   message: { type: String },
//   source: { type: String, enum: ["facebook", "instagram", "website"], required: true },
//   form_id: { type: String },
//   lead_id: { type: String },
//   createdAt: { type: Date, default: Date.now },
// });

// module.exports = mongoose.model("Lead", LeadSchema);



// const mongoose = require("mongoose");

// const LeadSchema = new mongoose.Schema({
//   name: { type: String },
//   contact: { type: String },
//   email: { type: String },
//   service: { type: String },
//   message: { type: String },
//   source: { 
//     type: String, 
//     enum: ["website", "facebook", "instagram"], 
//     default: "website" 
//   },
//   createdAt: { type: Date, default: Date.now },
// });

// module.exports = mongoose.model("Leads", LeadSchema);


const mongoose = require("mongoose");

const LeadSchema = new mongoose.Schema({
  name: { type: String },
  contact: { type: String },
  email: { type: String },
  service: { type: String },
  message: { type: String },
  source: { 
    type: String, 
    enum: ["website", "facebook", "instagram"], 
    default: "website" 
  },
  createdAt: { type: Date, default: Date.now },

  status: {
  type: String,
  enum: ["new", "in_progress", "converted", "lost"],
  default: "new",
},
});

module.exports = mongoose.model("Leads", LeadSchema);