import Application from "../models/Application.js";
import { extractKeywords, calculateMatchScore } from "../utils/keywordExtractor.js";

export const createApplication = async (req, res, next) => {
  try {
    const keywords = extractKeywords(req.body.jobDescription || "");
    const matchScore = calculateMatchScore(req.body.resumeText || "", keywords);

    const application = await Application.create({
      ...req.body,
      user: req.user._id,
      extractedKeywords: keywords,
      matchScore
    });

    res.status(201).json(application);
  } catch (error) {
    next(error);
  }
};

export const getApplications = async (req, res, next) => {
  try {
    const { status, search, jobType } = req.query;
    const filter = { user: req.user._id };

    if (status && status !== "All") filter.status = status;
    if (jobType && jobType !== "All") filter.jobType = jobType;
    if (search) {
      filter.$or = [
        { companyName: { $regex: search, $options: "i" } },
        { jobRole: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } }
      ];
    }

    const applications = await Application.find(filter).sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    next(error);
  }
};

export const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!application) {
      res.status(404);
      throw new Error("Application not found");
    }

    res.json(application);
  } catch (error) {
    next(error);
  }
};

export const updateApplication = async (req, res, next) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!application) {
      res.status(404);
      throw new Error("Application not found");
    }

    const keywords = extractKeywords(req.body.jobDescription || application.jobDescription || "");
    const matchScore = calculateMatchScore(req.body.resumeText || application.resumeText || "", keywords);

    Object.assign(application, {
      ...req.body,
      extractedKeywords: keywords,
      matchScore
    });

    const updated = await application.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!application) {
      res.status(404);
      throw new Error("Application not found");
    }

    await application.deleteOne();
    res.json({ message: "Application deleted successfully" });
  } catch (error) {
    next(error);
  }
};

export const addTask = async (req, res, next) => {
  try {
    const application = await Application.findOne({ _id: req.params.id, user: req.user._id });
    if (!application) {
      res.status(404);
      throw new Error("Application not found");
    }
    application.tasks.push(req.body);
    await application.save();
    res.status(201).json(application);
  } catch (error) {
    next(error);
  }
};

export const toggleTask = async (req, res, next) => {
  try {
    const application = await Application.findOne({ _id: req.params.id, user: req.user._id });
    if (!application) {
      res.status(404);
      throw new Error("Application not found");
    }

    const task = application.tasks.id(req.params.taskId);
    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    task.completed = !task.completed;
    await application.save();
    res.json(application);
  } catch (error) {
    next(error);
  }
};

export const addNote = async (req, res, next) => {
  try {
    const application = await Application.findOne({ _id: req.params.id, user: req.user._id });
    if (!application) {
      res.status(404);
      throw new Error("Application not found");
    }
    application.notes.push({ content: req.body.content });
    await application.save();
    res.status(201).json(application);
  } catch (error) {
    next(error);
  }
};
