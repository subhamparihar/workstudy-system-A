import db from "../config/db.js";

export const createUser = ({ name, email, password, role }, callback) => {
  const sql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, email, password, role || "user"], callback);
};

export const findUserByEmail = (email, callback) => {
  db.query("SELECT * FROM users WHERE email = ?", [email], callback);
};

export const findUserById = (id, callback) => {
  db.query(
    "SELECT id, name, email, role, created_at FROM users WHERE id = ?",
    [id],
    callback
  );
};

export const countUsers = (callback) => {
  db.query("SELECT COUNT(*) AS total FROM users", callback);
};
