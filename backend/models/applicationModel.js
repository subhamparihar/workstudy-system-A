import db from "../config/db.js";

export const createApplication = (
  { user_id, job_id, resume_link, cover_letter },
  callback
) => {
  const sql = `
    INSERT INTO applications (user_id, job_id, resume_link, cover_letter)
    VALUES (?, ?, ?, ?)
  `;
  db.query(sql, [user_id, job_id, resume_link, cover_letter], callback);
};

export const hasApplied = (userId, jobId, callback) => {
  db.query(
    "SELECT id FROM applications WHERE user_id = ? AND job_id = ?",
    [userId, jobId],
    callback
  );
};

export const getApplicationsByUser = (userId, callback) => {
  const sql = `
    SELECT a.id, a.resume_link, a.cover_letter, a.status, a.created_at,
           j.title AS job_title, j.company
    FROM applications a
    JOIN jobs j ON a.job_id = j.id
    WHERE a.user_id = ?
    ORDER BY a.created_at DESC
  `;
  db.query(sql, [userId], callback);
};

export const getAllApplications = (callback) => {
  const sql = `
    SELECT a.id, a.resume_link, a.cover_letter, a.status, a.created_at,
           u.name AS user_name, u.email, j.title AS job_title
    FROM applications a
    JOIN users u ON a.user_id = u.id
    JOIN jobs j ON a.job_id = j.id
    ORDER BY a.created_at DESC
  `;
  db.query(sql, callback);
};

export const updateApplicationStatus = (id, status, callback) => {
  db.query(
    "UPDATE applications SET status = ? WHERE id = ?",
    [status, id],
    callback
  );
};

export const countApplications = (callback) => {
  db.query("SELECT COUNT(*) AS total FROM applications", callback);
};
