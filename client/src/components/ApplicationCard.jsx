import { Link } from "react-router-dom";
import { CalendarDays, MapPin, Pencil, Trash2 } from "lucide-react";
import { formatDate, statusClass } from "../utils/status.js";

export default function ApplicationCard({ app, onDelete }) {
  return (
    <tr className="border-b border-slate-100 transition hover:bg-violet-50/50">
      <td className="px-5 py-4">
        <input type="checkbox" className="h-4 w-4 rounded border-slate-300" />
      </td>

      <td className="px-5 py-4 text-sm font-bold text-slate-700">
        APP-{String(app._id).slice(-4).toUpperCase()}
      </td>

      <td className="px-5 py-4 text-sm text-slate-500">
        {formatDate(app.appliedDate || app.createdAt)}
      </td>

      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-sm font-extrabold text-violet-700">
            {app.companyName?.slice(0, 1)}
          </div>
          <div>
            <p className="font-extrabold text-slate-900">{app.companyName}</p>
            <p className="text-xs text-slate-500">{app.location || "Remote"}</p>
          </div>
        </div>
      </td>

      <td className="px-5 py-4 text-xs font-bold uppercase text-slate-500">
        {app.jobType}
      </td>

      <td className="px-5 py-4">
        <p className="font-bold text-slate-800">{app.jobRole}</p>
        <p className="text-xs text-slate-500">Match {app.matchScore || 0}%</p>
      </td>

      <td className="px-5 py-4 text-sm text-slate-500">
        {app.contact?.email || app.contact?.name || "Not added"}
      </td>

      <td className="px-5 py-4">
        <span className={`badge ${statusClass(app.status)}`}>{app.status}</span>
      </td>

      <td className="px-5 py-4">
        <div className="flex justify-end gap-2">
          <Link to={`/applications/edit/${app._id}`} className="rounded-xl bg-slate-100 p-2 text-slate-600 hover:bg-violet-100 hover:text-violet-700">
            <Pencil size={16} />
          </Link>
          <button onClick={() => onDelete(app._id)} className="rounded-xl bg-slate-100 p-2 text-slate-600 hover:bg-red-100 hover:text-red-700">
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
}
