const SKILLS = [
  "javascript", "typescript", "react", "node", "express", "mongodb", "mongoose",
  "sql", "mysql", "postgresql", "python", "java", "c++", "html", "css",
  "tailwind", "bootstrap", "git", "github", "rest", "api", "graphql",
  "docker", "aws", "azure", "figma", "redux", "next.js", "jwt",
  "authentication", "testing", "agile", "communication", "problem solving",
  "data structures", "algorithms"
];

export const extractKeywords = (text = "") => {
  const normalized = text.toLowerCase();
  const found = SKILLS.filter(skill => normalized.includes(skill));
  return [...new Set(found)].map(skill =>
    skill.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
  );
};

export const calculateMatchScore = (resumeText = "", keywords = []) => {
  if (!keywords.length) return 0;
  const normalized = resumeText.toLowerCase();
  const matched = keywords.filter(k => normalized.includes(k.toLowerCase()));
  return Math.round((matched.length / keywords.length) * 100);
};
