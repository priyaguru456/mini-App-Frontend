import React, { useEffect, useState } from "react";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const username = localStorage.getItem("username"); // get username stored after login

    if (!username) {
      setError("No username found. Please log in.");
      setLoading(false);
      return;
    }

    fetch(`http://localhost:8080/api/auth/profile?username=${username}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Error: ${res.status} ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        setProfile(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to load profile.");
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading profile...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;

  return (
    <div>
      <h1>Profile</h1>
      <p><strong>Username:</strong> {profile?.username}</p>
      <p><strong>Email:</strong> {profile?.email}</p>
    </div>
  );
};

export default Profile;
