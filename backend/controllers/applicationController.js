import {
  createApplication,
  hasApplied,
  getApplicationsByUser,
  getAllApplications,
  updateApplicationStatus,
} from "../models/applicationModel.js";

export const applyToJob = (req, res) => {
  const user_id = req.user.id;
  const job_id = req.params.jobId;
  const { resumeLink, coverLetter } = req.body;

  if (!resumeLink || !coverLetter) {
    return res.status(400).json({ message: "Resume link and cover letter are required" });
  }

  hasApplied(user_id, job_id, (checkErr, rows) => {
    if (checkErr) {
      return res.status(500).json({ message: "Application failed", error: checkErr.message });
    }

    if (rows.length > 0) {
      return res.status(400).json({ message: "You already applied for this job" });
    }

    createApplication(
      {
        user_id,
        job_id,
        resume_link: resumeLink,
        cover_letter: coverLetter,
      },
      (err) => {
        if (err) {
          return res.status(500).json({ message: "Application failed", error: err.message });
        }
        res.status(201).json({ message: "Application submitted successfully" });
      }
    );
  });
};

export const myApplications = (req, res) => {
  getApplicationsByUser(req.user.id, (err, rows) => {
    if (err) return res.status(500).json({ message: "Could not fetch applications" });
    res.json(rows);
  });
};

export const allApplications = (_req, res) => {
  getAllApplications((err, rows) => {
    if (err) return res.status(500).json({ message: "Could not fetch all applications" });
    res.json(rows);
  });
};

export const changeApplicationStatus = (req, res) => {
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ message: "Status is required" });
  }

  updateApplicationStatus(req.params.id, status, (err) => {
    if (err) {
      return res.status(500).json({ message: "Failed to update application status" });
    }
    res.json({ message: "Application status updated" });
  });
};
