import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true },
    dueDate: Date,
    priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
    completed: { type: Boolean, default: false }
  },
  { timestamps: true }
);

const contactSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    linkedin: String,
    notes: String
  },
  { _id: false }
);

const documentSchema = new mongoose.Schema(
  {
    resumeName: String,
    resumeVersion: String,
    resumeLink: String,
    coverLetterName: String,
    coverLetterVersion: String,
    coverLetterNotes: String
  },
  { _id: false }
);

const noteSchema = new mongoose.Schema(
  {
    content: String,
    createdAt: { type: Date, default: Date.now }
  },
  { _id: true }
);

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true
    },
    jobRole: {
      type: String,
      required: [true, "Job role is required"],
      trim: true
    },
    location: { type: String, default: "Remote" },
    jobType: {
      type: String,
      enum: ["Internship", "Full-time", "Part-time", "Contract", "Remote"],
      default: "Internship"
    },
    status: {
      type: String,
      enum: ["Saved", "Applied", "OA", "Screening", "Technical Interview", "HR Interview", "Offer", "Accepted", "Rejected", "Withdrawn"],
      default: "Applied"
    },
    source: String,
    jobPortalLink: String,
    salaryNote: String,
    appliedDate: Date,
    deadline: Date,
    interviewDate: Date,
    jobDescription: String,
    resumeText: String,
    extractedKeywords: [String],
    matchScore: { type: Number, default: 0 },
    notes: [noteSchema],
    tasks: [taskSchema],
    contact: contactSchema,
    documents: documentSchema
  },
  { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);
export default Application;
