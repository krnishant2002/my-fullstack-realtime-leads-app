
// import React from "react";
// import Navbar from "../c_components/Navbar";
// import ClientForm from "../components/ClientForm";
// import FAQ from "../c_components/FAQ";
// import Footer from "../c_components/Footer";

// export default function ClientPage() {
//   return (
//     <>
//       <Navbar />

//       <div id="home" className="main-container">
//         <ClientForm />
//       </div>

//       <div id="faq">
//         <FAQ />
//       </div>

//       <div id="contact">
//         <Footer />
//       </div>
//     </>
//   );
// }


// import React from "react";
// import Navbar from "../components/Navbar";
// import HeroSection from "../components/HeroSection";
// import ClientForm from "../components/ClientForm";
// import FAQ from "../components/FAQ";
// import Footer from "../components/Footer";



import React from "react";
import Navbar from "../c_components/Navbar";
import ClientForm from "../components/ClientForm";
import HeroSection from "../c_components/HeroSection";
import FAQ from "../c_components/FAQ";
import Footer from "../c_components/Footer";

export default function ClientPage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <div id="lead-form">
        <ClientForm />
      </div>
      <FAQ />
      <Footer />
    </>
  );
}

