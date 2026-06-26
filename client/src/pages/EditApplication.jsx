import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api.js";
import ApplicationForm from "../components/ApplicationForm.jsx";

export default function EditApplication() {
  const { id } = useParams();
  const [app, setApp] = useState(null);
  const [task, setTask] = useState({ title: "", dueDate: "", priority: "Medium" });
  const [note, setNote] = useState("");
  const navigate = useNavigate();

  const load = async () => {
    const { data } = await api.get(`/applications/${id}`);
    setApp(data);
  };

  useEffect(() => {
    load();
  }, [id]);

  const submit = async (form) => {
    try {
      await api.put(`/applications/${id}`, form);
      toast.success("Application updated");
      navigate("/applications");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    await api.post(`/applications/${id}/tasks`, task);
    toast.success("Task added");
    setTask({ title: "", dueDate: "", priority: "Medium" });
    load();
  };

  const toggleTask = async (taskId) => {
    await api.patch(`/applications/${id}/tasks/${taskId}/toggle`);
    load();
  };

  const addNote = async (e) => {
    e.preventDefault();
    await api.post(`/applications/${id}/notes`, { content: note });
    toast.success("Note added");
    setNote("");
    load();
  };

  if (!app) return <p>Loading application...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold">Edit Application</h1>
        <p className="text-slate-500">{app.companyName} • {app.jobRole}</p>
      </div>

      <ApplicationForm initialData={app} onSubmit={submit} submitLabel="Update Application" />

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="glass-card p-6">
          <h2 className="text-xl font-extrabold">Tasks & Reminders</h2>
          <form onSubmit={addTask} className="mt-4 grid gap-3">
            <input className="input" placeholder="Task title" value={task.title} onChange={e => setTask({ ...task, title: e.target.value })} required />
            <input type="date" className="input" value={task.dueDate} onChange={e => setTask({ ...task, dueDate: e.target.value })} />
            <select className="input" value={task.priority} onChange={e => setTask({ ...task, priority: e.target.value })}>
              <option>Low</option><option>Medium</option><option>High</option>
            </select>
            <button className="btn-primary">Add Task</button>
          </form>

          <div className="mt-5 space-y-3">
            {app.tasks?.map(t => (
              <button key={t._id} onClick={() => toggleTask(t._id)} className="w-full rounded-2xl bg-white p-4 text-left shadow-sm">
                <p className={`font-bold ${t.completed ? "line-through text-slate-400" : ""}`}>{t.title}</p>
                <p className="text-xs text-slate-500">{t.priority} priority</p>
              </button>
            ))}
          </div>
        </section>

        <section className="glass-card p-6">
          <h2 className="text-xl font-extrabold">Notes</h2>
          <form onSubmit={addNote} className="mt-4 grid gap-3">
            <textarea className="input min-h-28" placeholder="Interview feedback, follow-up notes..." value={note} onChange={e => setNote(e.target.value)} required />
            <button className="btn-primary">Add Note</button>
          </form>

          <div className="mt-5 space-y-3">
            {app.notes?.map(n => (
              <div key={n._id} className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm text-slate-700">{n.content}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
