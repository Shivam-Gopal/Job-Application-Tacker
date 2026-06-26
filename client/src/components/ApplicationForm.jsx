import { useState } from "react";
import { JOB_TYPES, STATUSES } from "../utils/status.js";

const emptyForm = {
  companyName: "",
  jobRole: "",
  location: "",
  jobType: "Internship",
  status: "Applied",
  source: "",
  jobPortalLink: "",
  salaryNote: "",
  appliedDate: "",
  deadline: "",
  interviewDate: "",
  jobDescription: "",
  resumeText: "",
  contact: {
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    notes: ""
  },
  documents: {
    resumeName: "",
    resumeVersion: "",
    resumeLink: "",
    coverLetterName: "",
    coverLetterVersion: "",
    coverLetterNotes: ""
  }
};

export default function ApplicationForm({ initialData, onSubmit, submitLabel = "Save Application" }) {
  const [form, setForm] = useState(initialData || emptyForm);

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));
  const updateNested = (section, field, value) =>
    setForm(prev => ({ ...prev, [section]: { ...prev[section], [field]: value } }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <section className="glass-card p-6">
        <h2 className="text-xl font-extrabold">Job Details</h2>
        <p className="mb-5 text-sm text-slate-500">Enter real job application information.</p>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label">Company Name *</label>
            <input className="input mt-2" value={form.companyName} onChange={e => update("companyName", e.target.value)} required />
          </div>
          <div>
            <label className="label">Job Role *</label>
            <input className="input mt-2" value={form.jobRole} onChange={e => update("jobRole", e.target.value)} required />
          </div>
          <div>
            <label className="label">Location</label>
            <input className="input mt-2" value={form.location || ""} onChange={e => update("location", e.target.value)} />
          </div>
          <div>
            <label className="label">Job Type</label>
            <select className="input mt-2" value={form.jobType} onChange={e => update("jobType", e.target.value)}>
              {JOB_TYPES.map(type => <option key={type}>{type}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Status</label>
            <select className="input mt-2" value={form.status} onChange={e => update("status", e.target.value)}>
              {STATUSES.map(status => <option key={status}>{status}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Source</label>
            <input className="input mt-2" placeholder="LinkedIn, Referral, Naukri..." value={form.source || ""} onChange={e => update("source", e.target.value)} />
          </div>
          <div>
            <label className="label">Applied Date</label>
            <input type="date" className="input mt-2" value={form.appliedDate?.slice(0,10) || ""} onChange={e => update("appliedDate", e.target.value)} />
          </div>
          <div>
            <label className="label">Deadline</label>
            <input type="date" className="input mt-2" value={form.deadline?.slice(0,10) || ""} onChange={e => update("deadline", e.target.value)} />
          </div>
          <div>
            <label className="label">Interview Date</label>
            <input type="date" className="input mt-2" value={form.interviewDate?.slice(0,10) || ""} onChange={e => update("interviewDate", e.target.value)} />
          </div>
          <div>
            <label className="label">Job Link</label>
            <input className="input mt-2" value={form.jobPortalLink || ""} onChange={e => update("jobPortalLink", e.target.value)} />
          </div>
        </div>
      </section>

      <section className="glass-card p-6">
        <h2 className="text-xl font-extrabold">Recruiter Contact</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <input className="input" placeholder="Recruiter name" value={form.contact?.name || ""} onChange={e => updateNested("contact", "name", e.target.value)} />
          <input className="input" placeholder="Recruiter email" value={form.contact?.email || ""} onChange={e => updateNested("contact", "email", e.target.value)} />
          <input className="input" placeholder="Phone" value={form.contact?.phone || ""} onChange={e => updateNested("contact", "phone", e.target.value)} />
          <input className="input" placeholder="LinkedIn" value={form.contact?.linkedin || ""} onChange={e => updateNested("contact", "linkedin", e.target.value)} />
        </div>
      </section>

      <section className="glass-card p-6">
        <h2 className="text-xl font-extrabold">Resume & Cover Letter</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <input className="input" placeholder="Resume name" value={form.documents?.resumeName || ""} onChange={e => updateNested("documents", "resumeName", e.target.value)} />
          <input className="input" placeholder="Resume version" value={form.documents?.resumeVersion || ""} onChange={e => updateNested("documents", "resumeVersion", e.target.value)} />
          <input className="input" placeholder="Resume link" value={form.documents?.resumeLink || ""} onChange={e => updateNested("documents", "resumeLink", e.target.value)} />
          <input className="input" placeholder="Cover letter name" value={form.documents?.coverLetterName || ""} onChange={e => updateNested("documents", "coverLetterName", e.target.value)} />
        </div>
      </section>

      <section className="glass-card p-6">
        <h2 className="text-xl font-extrabold">JD Keyword Extraction</h2>
        <p className="mb-5 text-sm text-slate-500">Paste job description and your resume skills. The backend will extract keywords and calculate match score.</p>
        <div className="grid gap-4">
          <textarea className="input min-h-36" placeholder="Paste job description here..." value={form.jobDescription || ""} onChange={e => update("jobDescription", e.target.value)} />
          <textarea className="input min-h-28" placeholder="Paste resume skills/summary here..." value={form.resumeText || ""} onChange={e => update("resumeText", e.target.value)} />
        </div>
      </section>

      <button className="btn-primary w-full md:w-auto" type="submit">{submitLabel}</button>
    </form>
  );
}
