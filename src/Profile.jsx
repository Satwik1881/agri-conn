// src/Profile.jsx
import React from "react";
import { useAuth } from "./AuthContext";

export default function Profile(){
  const { user } = useAuth();

  return (
    <div>
      <h2>Profile</h2>
      <p><strong>Username:</strong> {user?.username}</p>
      <p><strong>Email:</strong> {user?.email}</p>
      <p><strong>Role:</strong> {user?.role}</p>
    </div>
  );
}
