import Application from "../models/Application.js";

const STAGES = ["Saved", "Applied", "OA", "Screening", "Technical Interview", "HR Interview", "Offer", "Accepted", "Rejected", "Withdrawn"];

export const getAnalytics = async (req, res, next) => {
  try {
    const apps = await Application.find({ user: req.user._id });

    const total = apps.length;
    const counts = Object.fromEntries(STAGES.map(stage => [stage, apps.filter(a => a.status === stage).length]));

    const interviews = apps.filter(a =>
      ["OA", "Screening", "Technical Interview", "HR Interview", "Offer", "Accepted"].includes(a.status)
    ).length;

    const offers = apps.filter(a => ["Offer", "Accepted"].includes(a.status)).length;
    const rejected = counts.Rejected || 0;
    const pending = apps.filter(a => !["Rejected", "Accepted", "Withdrawn"].includes(a.status)).length;

    const responseRate = total ? Math.round((interviews / total) * 100) : 0;
    const offerRate = total ? Math.round((offers / total) * 100) : 0;

    const statusDistribution = STAGES.map(stage => ({
      name: stage,
      value: counts[stage]
    })).filter(item => item.value > 0);

    const monthlyMap = {};
    apps.forEach(app => {
      const date = app.appliedDate || app.createdAt;
      const key = new Date(date).toLocaleString("default", { month: "short", year: "numeric" });
      monthlyMap[key] = (monthlyMap[key] || 0) + 1;
    });

    const monthlyApplications = Object.entries(monthlyMap).map(([month, count]) => ({
      month,
      count
    }));

    const funnel = ["Applied", "OA", "Screening", "Technical Interview", "HR Interview", "Offer", "Accepted"].map(stage => ({
      stage,
      count: counts[stage] || 0
    }));

    const upcomingTasks = apps.flatMap(app =>
      app.tasks
        .filter(task => !task.completed && task.dueDate)
        .map(task => ({
          applicationId: app._id,
          companyName: app.companyName,
          jobRole: app.jobRole,
          title: task.title,
          dueDate: task.dueDate,
          priority: task.priority
        }))
    ).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)).slice(0, 6);

    res.json({
      total,
      interviews,
      offers,
      rejected,
      pending,
      responseRate,
      offerRate,
      counts,
      statusDistribution,
      monthlyApplications,
      funnel,
      upcomingTasks
    });
  } catch (error) {
    next(error);
  }
};
