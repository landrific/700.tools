"use client"
// components/form.tsx
import React, { useState } from "react";


export const Form = memo(({ onSubmit }) => {
  const [state, setState] = useState({
    name: null,
    email: null,
    
  });
  const handleInputChange = (field, value) => {
    setState((prev) => ({ ...prev, [field]: value }));
  };
  const handleSubmitForm = (e) => {
    e.preventDefault();
    const { name, email } = state
    const formData = { name, email};
    // Call the onSubmit function passed from the parent component
    handleSubmit(formData);
  };
  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input
        value={state.name || ""}
        id="name"
        onChange={(e) => handleInputChange("name", e.target.value)}
      />
      <label htmlFor="email">Email</label>
      <input
        value={state.email || ""}
        id="email"
        onChange={(e) => handleInputChange("email", e.target.value)}
      />
      <label htmlFor="request">Request</label>
      
    <button type='submit'>submit</button>
    </form>
  );
}
)