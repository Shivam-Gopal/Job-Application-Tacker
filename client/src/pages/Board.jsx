import { useEffect, useState } from "react";
import api from "../services/api.js";
import { STATUSES, statusClass } from "../utils/status.js";

export default function Board() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    api.get("/applications").then(res => setApps(res.data));
  }, []);

  const grouped = STATUSES.reduce((acc, status) => {
    acc[status] = apps.filter(app => app.status === status);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold">Pipeline Board</h1>
        <p className="text-slate-500">Kanban-style application tracking from real saved applications.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {STATUSES.map(status => (
          <div key={status} className="panel min-h-72 p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className={`badge ${statusClass(status)}`}>{status}</span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">{grouped[status]?.length || 0}</span>
            </div>

            <div className="space-y-3">
              {grouped[status]?.map(app => (
                <div key={app._id} className="rounded-2xl bg-slate-50 p-4">
                  <h3 className="font-extrabold text-slate-900">{app.jobRole}</h3>
                  <p className="text-sm font-semibold text-slate-500">{app.companyName}</p>
                  <p className="mt-1 text-xs text-slate-400">{app.location || "Remote"}</p>
                  <div className="mt-3 h-2 rounded-full bg-white">
                    <div className="h-2 rounded-full bg-violet-700" style={{ width: `${app.matchScore || 0}%` }} />
                  </div>
                </div>
              ))}
              {!grouped[status]?.length && (
                <p className="rounded-2xl border border-dashed border-slate-200 p-4 text-center text-xs font-semibold text-slate-400">
                  No applications
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
