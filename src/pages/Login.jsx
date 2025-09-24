

// import React, { useState } from "react";
// import API from "../api/api";

// const Login = () => {
//   const [username, setUsername] = useState(""); // change email → username
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       // Send the correct keys that backend expects
//       const res = await API.post("/auth/login", { username, password });
//       localStorage.setItem("token", res.data.token);
//       window.location.href = "/"; // redirect to home
//     } catch (err) {
//       setError("Invalid credentials");
//     }
//   };

//   return (
//     <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}>
//       <h2>Login</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
//         <input
//           type="text"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           required
//           style={{ padding: "10px", fontSize: "16px" }}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//           style={{ padding: "10px", fontSize: "16px" }}
//         />
//         <button
//           type="submit"
//           style={{
//             padding: "10px",
//             fontSize: "16px",
//             backgroundColor: "#000",
//             color: "#fff",
//             border: "none",
//             cursor: "pointer",
//           }}
//         >
//           Login
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from "react";
// import API from "../api/api";

// const Login = () => {
//   const [email, setEmail] = useState(""); 
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await API.post("/auth/login", { email, password });
//       localStorage.setItem("userEmail", email); // or token if backend returns it
//       window.location.href = "/profile"; // redirect to profile
//     } catch (err) {
//       setError("Invalid credentials");
//     }
//   };

//   return (
//     <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}>
//       <h2>Login</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       <form
//         onSubmit={handleLogin}
//         style={{ display: "flex", flexDirection: "column", gap: "15px" }}
//       >
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//           style={{ padding: "10px", fontSize: "16px" }}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//           style={{ padding: "10px", fontSize: "16px" }}
//         />
//         <button
//           type="submit"
//           style={{
//             padding: "10px",
//             fontSize: "16px",
//             backgroundColor: "#000",
//             color: "#fff",
//             border: "none",
//             cursor: "pointer",
//           }}
//         >
//           Login
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Login;


import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:8080/api/auth/login",
        { username, password },
        { headers: { "Content-Type": "application/json" } }
      );
      localStorage.setItem("user", JSON.stringify(res.data));
      window.location.href = "/profile";
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "2rem auto", textAlign: "center" }}>
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required style={{ padding: "10px" }} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: "10px" }} />
        <button type="submit" style={{ padding: "10px", background: "#000", color: "#fff", border: "none", cursor: "pointer" }}>Login</button>
      </form>
    </div>
  );
};

export default Login;
