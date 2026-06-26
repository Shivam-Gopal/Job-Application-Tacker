import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/register", form);
      login(data);
      toast.success("Account created");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,#c7d2fe,transparent_35%),radial-gradient(circle_at_bottom_right,#f5d0fe,transparent_35%),#f8fafc] p-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-glow">
        <h2 className="text-3xl font-extrabold">Create account</h2>
        <p className="mt-2 text-sm text-slate-500">Start tracking applications like a pro.</p>

        <div className="mt-8 space-y-4">
          <input className="input" placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          <input className="input" type="password" placeholder="Password minimum 6 characters" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
          <button className="btn-primary w-full">Register</button>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already registered? <Link to="/login" className="font-bold text-indigo-600">Login</Link>
        </p>
      </form>
    </div>
  );
}
