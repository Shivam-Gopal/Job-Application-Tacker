import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api.js";
import ApplicationCard from "../components/ApplicationCard.jsx";
import { JOB_TYPES, STATUSES } from "../utils/status.js";

export default function Applications() {
  const [apps, setApps] = useState([]);
  const [filters, setFilters] = useState({ search: "", status: "All", jobType: "All" });

  const load = async () => {
    const params = new URLSearchParams(filters).toString();
    const { data } = await api.get(`/applications?${params}`);
    setApps(data);
  };

  useEffect(() => {
    load();
  }, [filters.status, filters.jobType]);

  const deleteApp = async (id) => {
    if (!confirm("Delete this application?")) return;
    await api.delete(`/applications/${id}`);
    toast.success("Application deleted");
    load();
  };

  const searchSubmit = (e) => {
    e.preventDefault();
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-extrabold">Applications</h1>
          <p className="text-slate-500">Showing {apps.length} applications based on your saved records.</p>
        </div>
      </div>

      <form onSubmit={searchSubmit} className="panel grid gap-3 p-4 md:grid-cols-[1.5fr_1fr_1fr_auto]">
        <input className="input" placeholder="Search company, role, location..." value={filters.search} onChange={e => setFilters({ ...filters, search: e.target.value })} />
        <select className="input" value={filters.status} onChange={e => setFilters({ ...filters, status: e.target.value })}>
          <option>All</option>
          {STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="input" value={filters.jobType} onChange={e => setFilters({ ...filters, jobType: e.target.value })}>
          <option>All</option>
          {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
        </select>
        <button className="btn-primary px-8">Search</button>
      </form>

      <div className="panel overflow-hidden">
        {apps.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-slate-50 text-xs font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4"></th>
                  <th className="px-5 py-4">ID</th>
                  <th className="px-5 py-4">Date Applied</th>
                  <th className="px-5 py-4">Company</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">Position</th>
                  <th className="px-5 py-4">Contact</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {apps.map(app => <ApplicationCard key={app._id} app={app} onDelete={deleteApp} />)}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <h2 className="text-xl font-extrabold">No applications found</h2>
            <p className="mt-2 text-slate-500">Add your first job application or change filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
