import {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
} from "../models/jobModel.js";

export const fetchJobs = (_req, res) => {
  getAllJobs((err, rows) => {
    if (err) return res.status(500).json({ message: "Failed to fetch jobs" });
    res.json(rows);
  });
};

export const fetchJob = (req, res) => {
  getJobById(req.params.id, (err, rows) => {
    if (err) return res.status(500).json({ message: "Failed to fetch job" });
    if (rows.length === 0) return res.status(404).json({ message: "Job not found" });
    res.json(rows[0]);
  });
};

export const addJob = (req, res) => {
  const { title, company, location, salary, category, description } = req.body;

  if (!title || !company || !location || !salary || !category || !description) {
    return res.status(400).json({ message: "All job fields are required" });
  }

  createJob(
    { title, company, location, salary, category, description, created_by: req.user.id },
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Failed to create job", error: err.message });
      }
      res.status(201).json({ message: "Job created", jobId: result.insertId });
    }
  );
};

export const editJob = (req, res) => {
  updateJob(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json({ message: "Failed to update job" });
    res.json({ message: "Job updated" });
  });
};

export const removeJob = (req, res) => {
  deleteJob(req.params.id, (err) => {
    if (err) return res.status(500).json({ message: "Failed to delete job" });
    res.json({ message: "Job deleted" });
  });
};
