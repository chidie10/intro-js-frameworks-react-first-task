import React from "react";
import "../App.css"; // we’ll keep styles in App.css for now

function ProfileCard({ name, image, description }) {
  return (
    <div className="profile-card">
      <img src={image} alt={name} className="profile-image" />
      <h2 className="profile-name">{name}</h2>
      <p className="profile-description">{description}</p>
    </div>
  );
}

export default ProfileCard;