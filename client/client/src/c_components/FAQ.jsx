

// export default function FAQ() {
//   const faqs = [
//     {
//       q: "How long does it take to get a response?",
//       a: "Usually within 24 hours. Our team will contact you soon!",
//     },
//     {
//       q: "Can I modify my lead after submitting?",
//       a: "Yes! Contact our support with your registered email or phone number.",
//     },
//     {
//       q: "Is my data safe?",
//       a: "Absolutely. We use secure encryption and never share your data with third parties.",
//     },
//   ];

//   return (
//     <div className="faq-section" id="faq">
//       <h2>Frequently Asked Questions</h2>
//       <div className="faq-list">
//         {faqs.map((f, i) => (
//           <div key={i} className="faq-item">
//             <h4>{f.q}</h4>
//             <p>{f.a}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";

import "../styles/FAQ.css";


export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What is RealTime Leads?",
      answer:
        "RealTime Leads helps businesses capture customer inquiries instantly from their website and deliver them directly to the admin dashboard in real-time using Socket.io.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Absolutely. All communications between client and server are encrypted, and sensitive data is stored securely in MongoDB with strict access controls.",
    },
    {
      question: "Can I integrate this with my existing CRM?",
      answer:
        "Yes. You can integrate RealTime Leads with any CRM using REST APIs or Webhooks for seamless data syncing.",
    },
    {
      question: "How fast do leads appear in the dashboard?",
      answer:
        "Instantly! Once a client submits their info, the lead is pushed in real time to the admin dashboard using WebSockets.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        <h2 className="faq-title">💡 Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${activeIndex === index ? "active" : ""}`}
              onClick={() => toggleFAQ(index)}
            >
              <div className="faq-question">
                {faq.question}
                <span className="faq-icon">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </div>
              <div className="faq-answer">{faq.answer}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
