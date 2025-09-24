// import React from "react";

// function Footer() {
//   const footerStyle = {
//     background: "linear-gradient(90deg, #000000, #1a1a1a)", // subtle gradient
//     color: "#fff",
//     textAlign: "center",
//     padding: "2rem 1rem",
//     width: "100%",
//   };

//   const linksStyle = {
//     display: "flex",
//     justifyContent: "center",
//     gap: "1.5rem",
//     margin: "1rem 0",
//   };

//   const linkStyle = {
//     color: "#fff",
//     textDecoration: "none",
//     fontWeight: "bold",
//     transition: "color 0.3s",
//   };

//   const linkHover = (e) => (e.target.style.color = "#ff6347"); // tomato color on hover
//   const linkLeave = (e) => (e.target.style.color = "#fff");

//   return (
//     <footer style={footerStyle}>
//       <h3>My Social Media App</h3>
//       <div style={linksStyle}>
//         <a
//           href="/"
//           style={linkStyle}
//           onMouseEnter={linkHover}
//           onMouseLeave={linkLeave}
//         >
//           Home
//         </a>
//         <a
//           href="/about"
//           style={linkStyle}
//           onMouseEnter={linkHover}
//           onMouseLeave={linkLeave}
//         >
//           About
//         </a>
//         <a
//           href="/contact"
//           style={linkStyle}
//           onMouseEnter={linkHover}
//           onMouseLeave={linkLeave}
//         >
//           Contact
//         </a>
//       </div>
//       <p>Follow us on social media:</p>
//       <div style={linksStyle}>
//         <a
//           href="https://facebook.com"
//           target="_blank"
//           rel="noopener noreferrer"
//           style={linkStyle}
//           onMouseEnter={linkHover}
//           onMouseLeave={linkLeave}
//         >
//           Facebook
//         </a>
//         <a
//           href="https://twitter.com"
//           target="_blank"
//           rel="noopener noreferrer"
//           style={linkStyle}
//           onMouseEnter={linkHover}
//           onMouseLeave={linkLeave}
//         >
//           Twitter
//         </a>
//         <a
//           href="https://instagram.com"
//           target="_blank"
//           rel="noopener noreferrer"
//           style={linkStyle}
//           onMouseEnter={linkHover}
//           onMouseLeave={linkLeave}
//         >
//           Instagram
//         </a>
//       </div>
//       <p style={{ marginTop: "1rem", fontSize: "0.9rem" }}>
//         © 2025 My Social Media App. All rights reserved.
//       </p>
//     </footer>
//   );
// }

// export default Footer;



import React, { useState } from "react";
import { FaInfoCircle, FaEnvelope, FaPhone, FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  const [visibleSection, setVisibleSection] = useState(""); // "" | "about" | "contact"

  const footerStyle = {
    background: "linear-gradient(90deg, #0d0d0d, #1a1a1a)",
    color: "#fff",
    textAlign: "center",
    padding: "2rem 1rem",
    width: "100%",
  };

  const linksStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "2rem",
    margin: "1rem 0",
    flexWrap: "wrap",
  };

  const linkStyle = {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "bold",
    transition: "color 0.3s",
    cursor: "pointer",
  };

  const linkHover = (e) => (e.target.style.color = "#ff6347");
  const linkLeave = (e) => (e.target.style.color = "#fff");

  const sectionCardStyle = {
    background: "#1f1f1f",
    color: "#ccc",
    padding: "1.8rem",
    borderRadius: "15px",
    maxWidth: "650px",
    margin: "1rem auto",
    boxShadow: "0 6px 18px rgba(0,0,0,0.4)",
    textAlign: "left",
    lineHeight: 1.7,
    transition: "all 0.3s ease",
  };

  const sectionHeaderStyle = {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontSize: "1.4rem",
    marginBottom: "0.8rem",
    color: "#ffcc00",
  };

  return (
    <footer style={footerStyle}>
      <h3 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>ConnectSphere</h3>

      {/* Footer Links */}
      <div style={linksStyle}>
        <span
          style={linkStyle}
          onClick={() => setVisibleSection("")}
          onMouseEnter={linkHover}
          onMouseLeave={linkLeave}
        >
          Home
        </span>
        <span
          style={linkStyle}
          onClick={() => setVisibleSection("about")}
          onMouseEnter={linkHover}
          onMouseLeave={linkLeave}
        >
          About
        </span>
        <span
          style={linkStyle}
          onClick={() => setVisibleSection("contact")}
          onMouseEnter={linkHover}
          onMouseLeave={linkLeave}
        >
          Contact
        </span>
      </div>

      {/* About Section */}
      {visibleSection === "about" && (
        <div style={sectionCardStyle}>
          <h4 style={sectionHeaderStyle}>
            <FaInfoCircle /> About ConnectSphere
          </h4>
          <p>
            ConnectSphere is a modern social media platform designed to connect people professionally and socially.
            Share ideas, network, and engage with communities in a secure and user-friendly environment.
          </p>
          <p>
            Our mission is to provide a safe, interactive, and vibrant space for users to express themselves, share
            experiences, and build meaningful connections.
          </p>
        </div>
      )}

      {/* Contact Section */}
      {visibleSection === "contact" && (
        <div style={sectionCardStyle}>
          <h4 style={sectionHeaderStyle}>
            <FaEnvelope /> Contact Us
          </h4>
          <p><FaEnvelope /> Email: support@connectsphere.com</p>
          <p><FaPhone /> Phone: +91 9876543210</p>
        </div>
      )}

      {/* Social Links */}
      <p style={{ marginTop: "1rem", fontWeight: "bold" }}>Follow us on social media:</p>
      <div style={linksStyle}>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
          onMouseEnter={linkHover}
          onMouseLeave={linkLeave}
        >
          <FaFacebook size={26} />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
          onMouseEnter={linkHover}
          onMouseLeave={linkLeave}
        >
          <FaTwitter size={26} />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
          onMouseEnter={linkHover}
          onMouseLeave={linkLeave}
        >
          <FaInstagram size={26} />
        </a>
      </div>

      <p style={{ marginTop: "2rem", fontSize: "0.9rem", color: "#aaa" }}>
        © 2025 ConnectSphere. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
