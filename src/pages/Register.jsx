// import React, { useState } from "react";
// import API from "../api/api";

// const Register = () => {
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     try {
//       await API.post("/auth/register", { username, email, password });
//       setMessage("Registration successful! You can login now.");
//     } catch (err) {
//       setMessage("Error: " + err.response?.data?.message || err.message);
//     }
//   };

//   return (
//     <div>
//       <h2>Register</h2>
//       {message && <p>{message}</p>}
//       <form onSubmit={handleRegister}>
//         <input
//           type="text"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           required
//         />
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// };

// export default Register;



// import React, { useState } from "react";
// import axios from "axios";

// const Register = () => {
//   const [user, setUser] = useState({
//     username: "",
//     email: "",
//     password: "",
//   });
//   const [message, setMessage] = useState("");

//   // Update state dynamically
//   const handleChange = (e) => {
//     setUser({
//       ...user,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleRegister = async (e) => {
//     e.preventDefault();

//     // Simple validation
//     if (!user.username || !user.email || !user.password) {
//       setMessage("All fields are required!");
//       return;
//     }

//     try {
//       const response = await axios.post(
//         "http://localhost:8080/api/auth/register",
//         user,
//         {
//           headers: { "Content-Type": "application/json" },
//         }
//       );
//       setMessage("Registration successful! You can login now.");
//       setUser({ username: "", email: "", password: "" }); // Reset form
//     } catch (err) {
//       setMessage(
//         "Error: " +
//           (err.response?.data?.message || JSON.stringify(err.response?.data) || err.message)
//       );
//     }
//   };

//   return (
//     <div style={{ maxWidth: "400px", margin: "2rem auto" }}>
//       <h2>Register</h2>
//       {message && <p>{message}</p>}
//       <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
//         <input
//           type="text"
//           name="username"
//           placeholder="Username"
//           value={user.username}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={user.email}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={user.password}
//           onChange={handleChange}
//           required
//         />
//         <button type="submit" style={{ padding: "0.5rem", fontWeight: "bold" }}>Register</button>
//       </form>
//     </div>
//   );
// };

// export default Register;



import React, { useState } from "react";
import axios from "axios";

const Register = () => {
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!user.username || !user.email || !user.password) {
      setMessage("All fields are required!");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:8080/api/auth/register",
        user,
        { headers: { "Content-Type": "application/json" } }
      );
      setMessage(res.data.message || "Registration successful!");
      setUser({ username: "", email: "", password: "" });
    } catch (err) {
      setMessage(
        err.response?.data?.message || err.message || "Registration failed"
      );
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "2rem auto" }}>
      <h2 style={{ textAlign: "center" }}>Register</h2>
      {message && <p style={{ color: "red" }}>{message}</p>}
      <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input type="text" name="username" placeholder="Username" value={user.username} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={user.email} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" value={user.password} onChange={handleChange} required />
        <button type="submit" style={{ padding: "10px", background: "#000", color: "#fff", border: "none", cursor: "pointer" }}>Register</button>
      </form>
    </div>
  );
};

export default Register;
