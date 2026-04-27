import db from "../config/db.js";

export const getAllJobs = (callback) => {
  db.query("SELECT * FROM jobs ORDER BY created_at DESC", callback);
};

export const getJobById = (id, callback) => {
  db.query("SELECT * FROM jobs WHERE id = ?", [id], callback);
};

export const createJob = (
  { title, company, location, salary, category, description, created_by },
  callback
) => {
  const sql = `
    INSERT INTO jobs (title, company, location, salary, category, description, created_by)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(
    sql,
    [title, company, location, salary, category, description, created_by],
    callback
  );
};

export const updateJob = (
  id,
  { title, company, location, salary, category, description },
  callback
) => {
  const sql = `
    UPDATE jobs
    SET title = ?, company = ?, location = ?, salary = ?, category = ?, description = ?
    WHERE id = ?
  `;
  db.query(
    sql,
    [title, company, location, salary, category, description, id],
    callback
  );
};

export const deleteJob = (id, callback) => {
  db.query("DELETE FROM jobs WHERE id = ?", [id], callback);
};

export const countJobs = (callback) => {
  db.query("SELECT COUNT(*) AS total FROM jobs", callback);
};
