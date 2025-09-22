import React from "react";
import SignupForm from "./components/SignupForm";
import LoginForm from "./components/LoginForm";

export default function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 40 }}>
      <SignupForm />
      <LoginForm />
    </div>
  );
}
