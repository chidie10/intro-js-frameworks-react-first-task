import React from "react";
import ProfileCard from "./Components/ProfileCard";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>Team Profiles</h1>
      <div className="card-list">
        <ProfileCard
          name="chisky graphics"
          image="https://i.pravatar.cc/400?img=58"
          description="preserving memories and making dreams come through."
          />

        </div>
    </div>
  );
}

export default App;    