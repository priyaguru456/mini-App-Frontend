// import React from "react";
// import { Link } from "react-router-dom";

// const Header = () => {
//   const token = localStorage.getItem("token");

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     window.location.href = "/login";
//   };

//   return (
//     <header>
//       <nav>
//         <Link to="/">Home</Link>
//         {token ? (
//           <>
//             <Link to="/profile">Profile</Link>
//             <button onClick={handleLogout}>Logout</button>
//           </>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/register">Register</Link>
//           </>
//         )}
//       </nav>
//     </header>
//   );
// };

// export default Header;



// import React from "react";
// import { Link } from "react-router-dom";
// import { FaFacebook, FaTwitter, FaInstagram, FaUserCircle } from "react-icons/fa";

// function Header() {
//   const headerStyle = {
//     background: "#000",
//     color: "#fff",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: "1rem 2rem",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000,
//   };

//   const navStyle = {
//     display: "flex",
//     gap: "1.5rem",
//     alignItems: "center",
//   };

//   const linkStyle = {
//     color: "#fff",
//     textDecoration: "none",
//     fontWeight: "bold",
//     transition: "color 0.3s",
//   };

//   const linkHover = (e) => (e.target.style.color = "#ff6347"); // tomato color on hover
//   const linkLeave = (e) => (e.target.style.color = "#fff");

//   const iconStyle = { marginLeft: "0.5rem", cursor: "pointer", transition: "color 0.3s" };
//   const iconHover = (e) => (e.target.style.color = "#ff6347");
//   const iconLeave = (e) => (e.target.style.color = "#fff");

//   return (
//     <header style={headerStyle}>
//       <h2>My Social Media App</h2>
//       <nav style={navStyle}>
//         <Link to="/" style={linkStyle} onMouseEnter={linkHover} onMouseLeave={linkLeave}>Home</Link>
//         <Link to="/login" style={linkStyle} onMouseEnter={linkHover} onMouseLeave={linkLeave}>Login</Link>
//         <Link to="/register" style={linkStyle} onMouseEnter={linkHover} onMouseLeave={linkLeave}>Register</Link>

//         {/* Social Icons */}
//         <FaFacebook style={iconStyle} onMouseEnter={iconHover} onMouseLeave={iconLeave} />
//         <FaTwitter style={iconStyle} onMouseEnter={iconHover} onMouseLeave={iconLeave} />
//         <FaInstagram style={iconStyle} onMouseEnter={iconHover} onMouseLeave={iconLeave} />

//         {/* Profile icon */}
//         <Link to="/profile" style={{ color: "#fff", marginLeft: "1rem" }}>
//           <FaUserCircle size={24} style={iconStyle} onMouseEnter={iconHover} onMouseLeave={iconLeave} />
//         </Link>
//       </nav>
//     </header>
//   );
// }

// export default Header;


import React from "react";
import { Link } from "react-router-dom";
import { FaUsers } from "react-icons/fa"; // Social icon

const Header = () => {
  // Hover effect functions
  const handleMouseEnter = (e) => (e.target.style.color = "#ffcc00"); // golden color
  const handleMouseLeave = (e) => (e.target.style.color = "#fff"); // back to white

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "#1d72b8",
        color: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <Link
        to="/"
        style={{ display: "flex", alignItems: "center", textDecoration: "none", color: "#fff" }}
      >
        <FaUsers size={32} style={{ marginRight: "0.5rem" }} />
        <span style={{ fontSize: "1.8rem", fontWeight: "bold" }}>ConnectSphere</span>
      </Link>

      {/* Navigation */}
      <nav style={{ display: "flex", gap: "1.5rem", fontWeight: "bold" }}>
        {["Home", "Register", "Login", "Profile"].map((item) => (
          <Link
            key={item}
            to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
            style={{
              color: "#fff",
              textDecoration: "none",
              transition: "color 0.3s",
            }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {item}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Header;
