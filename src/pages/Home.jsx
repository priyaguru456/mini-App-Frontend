// import React, { useEffect, useState } from "react";
// import API from "../api/api";
// import PostCard from "../components/PostCard";

// const Home = () => {
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     const fetchPosts = async () => {
//       try {
//         const res = await API.get("/posts");
//         setPosts(res.data);
//       } catch (err) {
//         console.log(err);
//       }
//     };
//     fetchPosts();
//   }, []);

//   return (
//     <div>
//       <h2>Home Feed</h2>
//       {posts.map((post) => (
//         <PostCard key={post.id} post={post} />
//       ))}
//     </div>
//   );
// };

// export default Home;




// import React, { useEffect, useState } from "react";
// import API from "../api/api";
// import PostCard from "../components/PostCard";

// const Home = () => {
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     const fetchPosts = async () => {
//       try {
//         const res = await API.get("/posts");
//         setPosts(res.data);
//       } catch (err) {
//         console.log(err);
//       }
//     };
//     fetchPosts();
//   }, []);

//   const containerStyle = {
//     maxWidth: "1200px",
//     margin: "20px auto",
//     padding: "0 20px",
//   };

//   const headingStyle = {
//     textAlign: "center",
//     fontSize: "32px",
//     marginBottom: "30px",
//     color: "#333",
//   };

//   const feedStyle = {
//     display: "flex",
//     flexDirection: "column",
//     gap: "20px",
//   };

//   return (
//     <div style={containerStyle}>
//       <h2 style={headingStyle}>Home Feed</h2>
//       <div style={feedStyle}>
//         {posts.length === 0 ? (
//           <p style={{ textAlign: "center", color: "#555" }}>
//             No posts yet. Start posting to see them here!
//           </p>
//         ) : (
//           posts.map((post) => <PostCard key={post.id} post={post} />)
//         )}
//       </div>
//     </div>
//   );
// };

// export default Home;


import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={{ maxWidth: "800px", margin: "2rem auto", padding: "1rem" }}>
      {/* Welcome Section */}
      <section style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#333" }}>
          Welcome to My Social Media App
        </h1>
        <p style={{ fontSize: "1.2rem", color: "#555", marginTop: "0.5rem" }}>
          To get started, please register and then login to access your feed.
        </p>
        <div style={{ marginTop: "1rem", display: "flex", justifyContent: "center", gap: "1rem" }}>
          <Link
            to="/register"
            style={{
              backgroundColor: "#1d72b8",
              color: "#fff",
              padding: "0.5rem 1rem",
              borderRadius: "5px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Register
          </Link>
          <Link
            to="/login"
            style={{
              backgroundColor: "#28a745",
              color: "#fff",
              padding: "0.5rem 1rem",
              borderRadius: "5px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Login
          </Link>
        </div>
      </section>

      {/* Feed Section */}
      <section style={{ marginTop: "3rem" }}>
        <h2 style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#333", marginBottom: "1rem" }}>
          Latest Updates
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ padding: "1rem", backgroundColor: "#f8f9fa", borderRadius: "8px" }}>
            <h3 style={{ margin: "0 0 0.5rem 0" }}>Welcome to the community!</h3>
            <p style={{ margin: 0, color: "#555" }}>
              Register to create your profile and start sharing posts with others.
            </p>
          </div>
          <div style={{ padding: "1rem", backgroundColor: "#f8f9fa", borderRadius: "8px" }}>
            <h3 style={{ margin: "0 0 0.5rem 0" }}>Stay Connected</h3>
            <p style={{ margin: 0, color: "#555" }}>
              Login to see the latest posts from your friends and community.
            </p>
          </div>
          <div style={{ padding: "1rem", backgroundColor: "#f8f9fa", borderRadius: "8px" }}>
            <h3 style={{ margin: "0 0 0.5rem 0" }}>Get Started</h3>
            <p style={{ margin: 0, color: "#555" }}>
              Start by registering, then login to explore all features of the app.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
