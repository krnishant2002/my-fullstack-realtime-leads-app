// import React, { useState } from "react";
// import axios from "axios";

// export default function ClientForm() {
//   const [form, setForm] = useState({
//     name: "",
//     contact: "",
//     email: "",
//     service: "",
//     message: "",
//   });
//   const [status, setStatus] = useState("");

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post(`${import.meta.env.VITE_API_BASE}/api/leads`, form);
//       setStatus("Lead sent successfully!");
//       setForm({ name: "", contact: "", email: "", service: "", message: "" });
//     } catch (err) {
//       console.error(err);
//       setStatus("Error sending lead");
//     }
//   };

//   return (
//     <div style={{ maxWidth: "400px", margin: "auto", padding: "20px" }}>
//       <h2>Client Form</h2>
//       <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px" }}>
//         <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
//         <input name="contact" value={form.contact} onChange={handleChange} placeholder="Contact" required />
//         <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
//         <input name="service" value={form.service} onChange={handleChange} placeholder="Service" required />
//         <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" />
//         <button type="submit">Submit</button>
//       </form>
//       {status && <p>{status}</p>}
//     </div>
//   );
// }


// import React, { useState } from "react";
// import axios from "axios";
// import "../styles/ClientForm.css";

// export default function ClientForm() {
//   const [form, setForm] = useState({
//     name: "",
//     contact: "",
//     email: "",
//     service: "",
//     message: "",
//   });
//   const [status, setStatus] = useState("");

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post(`${import.meta.env.VITE_API_BASE}/api/leads`, form);
//       setStatus("✅ Lead sent successfully!");
//       setForm({ name: "", contact: "", email: "", service: "", message: "" });
//     } catch (err) {
//       console.error(err);
//       setStatus("❌ Error sending lead");
//     }
//   };

  

//   return (
//     <div className="form-container">
//       <h2>Get in Touch</h2>
//       <p className="form-subtitle">
//         Fill in your details and we’ll contact you shortly!
//       </p>
//       <form onSubmit={handleSubmit} className="lead-form">
//         <input
//           name="name"
//           value={form.name}
//           onChange={handleChange}
//           placeholder="Full Name"
//           required
//         />
//         <input
//           name="contact"
//           value={form.contact}
//           onChange={handleChange}
//           placeholder="Phone Number"
//           required
//         />
//         <input
//           name="email"
//           value={form.email}
//           onChange={handleChange}
//           placeholder="Email"
//         />
//         <input
//           name="service"
//           value={form.service}
//           onChange={handleChange}
//           placeholder="Service Interested In"
//           required
//         />
//         <textarea
//           name="message"
//           value={form.message}
//           onChange={handleChange}
//           placeholder="Message (optional)"
//         />
//         <button type="submit">Submit Lead</button>
//       </form>
//       {status && <p className="status">{status}</p>}
//     </div>
//   );
// }



import React, { useState } from "react";
import axios from "axios";
import "../styles/ClientForm.css";

export default function ClientForm() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    email: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Base URL with fallback
    const API_BASE =
      import.meta.env.VITE_API_BASE || "http://localhost:3333";

    try {

      const res = await axios.post(`${API_BASE}/api/leads`, form);

      console.log("✅ Lead submitted:", res.data);

      setStatus("✅ Lead sent successfully!");
      setForm({
        name: "",
        contact: "",
        email: "",
        service: "",
        message: "",
      });
    } catch (err) {
      console.error("❌ Error submitting lead:", err.response?.data || err.message);
      setStatus("❌ Error sending lead. Please try again.");
    }
  };

  return (
    <div className="form-container">
      <h2>Get in Touch</h2>
      <p className="form-subtitle">
        Fill in your details and we’ll contact you shortly!
      </p>

      <form onSubmit={handleSubmit} className="lead-form">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full Name"
          required
        />
        <input
          name="contact"
          value={form.contact}
          onChange={handleChange}
          placeholder="Phone Number"
          required
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
        />
        <input
          name="service"
          value={form.service}
          onChange={handleChange}
          placeholder="Service Interested In"
          required
        />
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Message (optional)"
        />
        <button type="submit">Submit Lead</button>
      </form>

      {status && <p className="status">{status}</p>}
    </div>
  );
}
