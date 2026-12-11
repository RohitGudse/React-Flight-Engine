
import React from "react";
import "./App.css";

const UserProfile = ({ user }) => {
  const { name, membership, role, location } = user;

  return (
    <div className="profile-card">
      <div className="profile-header">
        <div className="profile-avatar">
          {name.charAt(0).toUpperCase()}
        </div>

        <div className="profile-info">
          <h2>{name}</h2>
          <span className="membership-badge">
            {membership}
          </span>
        </div>
      </div>

      <div className="profile-details">
        <p>
          <strong>Role:</strong> {role}
        </p>
        <p>
          <strong>Location:</strong> {location}
        </p>
      </div>

      <button className="profile-button">
        View Profile
      </button>
    </div>
  );
};

export default function App() {
  const userData = {
    name: "Rohit Gudse",
    membership: "Premium Member",
    role: "React Developer",
    location: "Mumbai, India",
  };

  return (
    <main className="app-container">
      <UserProfile user={userData} />
    </main>
  );
}
