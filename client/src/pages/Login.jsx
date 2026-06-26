import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { BriefcaseBusiness } from "lucide-react";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", form);
      login(data);
      toast.success("Login successful");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,#c7d2fe,transparent_35%),radial-gradient(circle_at_bottom_right,#f5d0fe,transparent_35%),#f8fafc] p-4">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-glow md:grid-cols-2">
        <div className="hidden bg-slate-950 p-10 text-white md:block">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-fuchsia-500">
            <BriefcaseBusiness />
          </div>
          <h1 className="mt-10 text-4xl font-extrabold">Track every opportunity beautifully.</h1>
          <p className="mt-4 text-slate-300">Applications, interviews, resumes, tasks, contacts, analytics and JD keywords in one premium dashboard.</p>
          <div className="mt-10 rounded-3xl bg-white/10 p-5">
            <p className="text-sm text-slate-300">Demo after seeding:</p>
            <p className="mt-2 font-bold">vaidehi@example.com</p>
            <p className="font-bold">123456</p>
          </div>
        </div>

        <form onSubmit={submit} className="p-8 md:p-10">
          <h2 className="text-3xl font-extrabold">Welcome back</h2>
          <p className="mt-2 text-sm text-slate-500">Login to your job tracking portal.</p>

          <div className="mt-8 space-y-4">
            <input className="input" type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            <input className="input" type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
            <button className="btn-primary w-full">Login</button>
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            New user? <Link to="/register" className="font-bold text-indigo-600">Create account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
