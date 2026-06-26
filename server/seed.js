import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "./models/User.js";
import Application from "./models/Application.js";
import connectDB from "./config/db.js";

dotenv.config();
await connectDB();

await User.deleteMany();
await Application.deleteMany();

const user = await User.create({
  name: "Vaidehi Deore",
  email: "vaidehi@example.com",
  password: "123456"
});

const sampleApps = [
  {
    user: user._id,
    companyName: "Google",
    jobRole: "Frontend Developer Intern",
    location: "Remote",
    jobType: "Internship",
    status: "Applied",
    source: "Careers Page",
    appliedDate: new Date("2026-05-25"),
    deadline: new Date("2026-06-10"),
    jobDescription: "React JavaScript REST API Git CSS frontend development",
    resumeText: "React JavaScript HTML CSS Git API",
    extractedKeywords: ["React", "Javascript", "Rest", "Api", "Git", "Css"],
    matchScore: 83,
    contact: { name: "Riya Sharma", email: "riya.hr@google-demo.com" },
    documents: { resumeName: "Frontend Resume", resumeVersion: "v1", coverLetterName: "Google CL", coverLetterVersion: "v1" },
    tasks: [{ title: "Follow up with recruiter", dueDate: new Date("2026-06-01"), priority: "Medium" }],
    notes: [{ content: "Applied through careers page." }]
  },
  {
    user: user._id,
    companyName: "Microsoft",
    jobRole: "Software Engineer Intern",
    location: "Hyderabad",
    jobType: "Internship",
    status: "OA",
    source: "LinkedIn",
    appliedDate: new Date("2026-05-20"),
    deadline: new Date("2026-06-05"),
    interviewDate: new Date("2026-06-03"),
    jobDescription: "Data structures algorithms JavaScript React Node problem solving",
    resumeText: "JavaScript React Node data structures algorithms",
    extractedKeywords: ["Data Structures", "Algorithms", "Javascript", "React", "Node"],
    matchScore: 100,
    contact: { name: "Aman Verma", email: "aman.hr@microsoft-demo.com" },
    tasks: [{ title: "Prepare DSA problems", dueDate: new Date("2026-06-02"), priority: "High" }]
  },
  {
    user: user._id,
    companyName: "TCS",
    jobRole: "MERN Stack Developer",
    location: "Pune",
    jobType: "Full-time",
    status: "Technical Interview",
    source: "Referral",
    appliedDate: new Date("2026-05-18"),
    interviewDate: new Date("2026-06-02"),
    jobDescription: "MongoDB Express React Node JWT REST API",
    resumeText: "MongoDB Express React Node JWT API",
    extractedKeywords: ["Mongodb", "Express", "React", "Node", "Jwt", "Rest", "Api"],
    matchScore: 100,
    contact: { name: "Neha Patil", email: "neha.hr@tcs-demo.com" }
  },
  {
    user: user._id,
    companyName: "Infosys",
    jobRole: "Backend Developer",
    location: "Bangalore",
    jobType: "Full-time",
    status: "Offer",
    source: "Naukri",
    appliedDate: new Date("2026-05-10"),
    jobDescription: "Node Express MongoDB SQL REST API authentication",
    resumeText: "Node Express MongoDB REST API authentication",
    extractedKeywords: ["Node", "Express", "Mongodb", "Sql", "Rest", "Api", "Authentication"],
    matchScore: 86,
    contact: { name: "Rahul Mehta", email: "rahul.hr@infosys-demo.com" }
  },
  {
    user: user._id,
    companyName: "Wipro",
    jobRole: "Junior Software Developer",
    location: "Mumbai",
    jobType: "Full-time",
    status: "Rejected",
    source: "Campus Drive",
    appliedDate: new Date("2026-05-12"),
    jobDescription: "Java SQL Git communication problem solving",
    resumeText: "Java SQL Git",
    extractedKeywords: ["Java", "Sql", "Git", "Communication", "Problem Solving"],
    matchScore: 60,
    contact: { name: "Priya Nair", email: "priya.hr@wipro-demo.com" }
  }
];

await Application.insertMany(sampleApps);

console.log("Sample data inserted successfully");
console.log("Demo Login: vaidehi@example.com / 123456");

await mongoose.connection.close();
