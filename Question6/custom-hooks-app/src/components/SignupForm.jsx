import React from "react";
import useForm from "../hooks/useForm";

export default function SignupForm() {
    const { values, handleChange, resetForm } = useForm({
        name: "",
        email: "",
        password: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Signup Data:", values);
        resetForm();
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10, width: 300 }}>
            <h2>Signup</h2>
            <input type="text" name="name" placeholder="Name" value={values.name} onChange={handleChange} />
            <input type="email" name="email" placeholder="Email" value={values.email} onChange={handleChange} />
            <input type="password" name="password" placeholder="Password" value={values.password} onChange={handleChange} />
            <button type="submit">Signup</button>
        </form>
    );
}
