import { useEffect, useState } from "react";
import { BarChart, Bar, Cell, PieChart, Pie, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Briefcase, CheckCircle2, Clock, TrendingUp } from "lucide-react";
import api from "../services/api.js";
import StatCard from "../components/StatCard.jsx";
import { formatDate } from "../utils/status.js";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/analytics").then(res => setData(res.data));
  }, []);

  if (!data) return <p className="p-6">Loading dashboard...</p>;

  return (
    <div className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Applications" value={data.total} icon={Briefcase} subtitle="All tracked roles" />
        <StatCard title="Responses" value={data.interviews} icon={TrendingUp} subtitle={`${data.responseRate}% response rate`} />
        <StatCard title="Offers" value={data.offers} icon={CheckCircle2} subtitle={`${data.offerRate}% offer rate`} />
        <StatCard title="Pending" value={data.pending} icon={Clock} subtitle={`${data.rejected} rejected`} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="panel p-6">
          <h2 className="text-xl font-extrabold">Status Distribution</h2>
          <div className="mt-6 h-80">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={data.statusDistribution} dataKey="value" nameKey="name" outerRadius={110} label>
                  {data.statusDistribution.map((_, i) => <Cell key={i} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-6">
          <h2 className="text-xl font-extrabold">Applications Per Month</h2>
          <div className="mt-6 h-80">
            <ResponsiveContainer>
              <BarChart data={data.monthlyApplications}>
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="panel p-6">
        <h2 className="text-xl font-extrabold">Upcoming Tasks</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {data.upcomingTasks.length ? data.upcomingTasks.map((task, i) => (
            <div key={i} className="rounded-2xl bg-slate-50 p-4">
              <p className="font-bold">{task.title}</p>
              <p className="text-sm text-slate-500">{task.companyName} • {task.jobRole}</p>
              <p className="mt-2 text-xs font-bold text-violet-700">Due: {formatDate(task.dueDate)} • {task.priority}</p>
            </div>
          )) : <p className="text-sm text-slate-500">No upcoming tasks yet.</p>}
        </div>
      </div>
    </div>
  );
}
