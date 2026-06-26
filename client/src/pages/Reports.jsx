import { useEffect, useState } from "react";
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import api from "../services/api.js";

export default function Reports() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/analytics").then(res => setData(res.data));
  }, []);

  if (!data) return <p>Loading reports...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold">Reports & Analytics</h1>
        <p className="text-slate-500">Measure your job search progress using real saved records.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="panel p-6">
          <h2 className="text-xl font-extrabold">Application Funnel</h2>
          <div className="mt-6 h-80">
            <ResponsiveContainer>
              <BarChart data={data.funnel}>
                <XAxis dataKey="stage" tick={{ fontSize: 10 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-6">
          <h2 className="text-xl font-extrabold">Monthly Trend</h2>
          <div className="mt-6 h-80">
            <ResponsiveContainer>
              <LineChart data={data.monthlyApplications}>
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line type="monotone" dataKey="count" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="panel p-6">
        <h2 className="text-xl font-extrabold">Stage Summary</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3 xl:grid-cols-5">
          {Object.entries(data.counts).map(([stage, count]) => (
            <div key={stage} className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-500">{stage}</p>
              <p className="mt-1 text-2xl font-extrabold">{count}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
