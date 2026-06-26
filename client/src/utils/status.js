export const STATUSES = [
  "Saved",
  "Applied",
  "OA",
  "Screening",
  "Technical Interview",
  "HR Interview",
  "Offer",
  "Accepted",
  "Rejected",
  "Withdrawn"
];

export const JOB_TYPES = ["Internship", "Full-time", "Part-time", "Contract", "Remote"];

export const statusClass = (status) => {
  const map = {
    Saved: "bg-slate-100 text-slate-700",
    Applied: "bg-blue-100 text-blue-700",
    OA: "bg-purple-100 text-purple-700",
    Screening: "bg-cyan-100 text-cyan-700",
    "Technical Interview": "bg-indigo-100 text-indigo-700",
    "HR Interview": "bg-fuchsia-100 text-fuchsia-700",
    Offer: "bg-emerald-100 text-emerald-700",
    Accepted: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
    Withdrawn: "bg-amber-100 text-amber-700"
  };
  return map[status] || "bg-slate-100 text-slate-700";
};

export const formatDate = (date) => {
  if (!date) return "Not set";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};
