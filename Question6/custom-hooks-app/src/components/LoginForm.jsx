import React from "react";
import useForm from "../hooks/useForm";

export default function LoginForm() {
    const { values, handleChange } = useForm({ email: "", password: "" });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Login Data:", values);
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10, width: 300, marginTop: 20 }}>
            <h2>Login</h2>
            <input type="email" name="email" placeholder="Email" value={values.email} onChange={handleChange} />
            <input type="password" name="password" placeholder="Password" value={values.password} onChange={handleChange} />
            <button type="submit">Login</button>
        </form>
    );
}
