import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Subham@123",
  database: "workstudy_db",
});

const promiseDb = db.promise();
const databaseName = "workstudy_db";

const hasColumn = async (tableName, columnName) => {
  const [rows] = await promiseDb.query(
    `
      SELECT 1
      FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = ?
        AND TABLE_NAME = ?
        AND COLUMN_NAME = ?
      LIMIT 1
    `,
    [databaseName, tableName, columnName]
  );

  return rows.length > 0;
};

const hasIndex = async (tableName, indexName) => {
  const [rows] = await promiseDb.query(
    `
      SELECT 1
      FROM INFORMATION_SCHEMA.STATISTICS
      WHERE TABLE_SCHEMA = ?
        AND TABLE_NAME = ?
        AND INDEX_NAME = ?
      LIMIT 1
    `,
    [databaseName, tableName, indexName]
  );

  return rows.length > 0;
};

const ensureColumn = async (tableName, columnName, definition) => {
  if (!(await hasColumn(tableName, columnName))) {
    await promiseDb.query(
      `ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${definition}`
    );
  }
};

const syncDatabase = async () => {
  await promiseDb.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(120) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await promiseDb.query(`
    CREATE TABLE IF NOT EXISTS jobs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(180) NOT NULL,
      company VARCHAR(180) NOT NULL DEFAULT '',
      location VARCHAR(180) NOT NULL DEFAULT '',
      salary VARCHAR(100) NOT NULL,
      category VARCHAR(100) NOT NULL DEFAULT '',
      description TEXT NOT NULL,
      created_by INT DEFAULT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await promiseDb.query(`
    CREATE TABLE IF NOT EXISTS applications (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      job_id INT NOT NULL,
      resume_link VARCHAR(255) DEFAULT NULL,
      cover_letter TEXT,
      status ENUM('pending', 'reviewed', 'shortlisted', 'rejected') NOT NULL DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await promiseDb.query(`
    ALTER TABLE users
    MODIFY COLUMN name VARCHAR(120) NOT NULL,
    MODIFY COLUMN email VARCHAR(120) NOT NULL,
    MODIFY COLUMN password VARCHAR(255) NOT NULL,
    MODIFY COLUMN role ENUM('admin', 'student', 'user') NOT NULL DEFAULT 'user'
  `);

  await promiseDb.query(`UPDATE users SET role = 'user' WHERE role = 'student'`);

  await promiseDb.query(`
    ALTER TABLE users
    MODIFY COLUMN role ENUM('user', 'admin') NOT NULL DEFAULT 'user'
  `);

  await ensureColumn("jobs", "company", "VARCHAR(180) NOT NULL DEFAULT ''");
  await ensureColumn("jobs", "location", "VARCHAR(180) NOT NULL DEFAULT ''");
  await ensureColumn("jobs", "category", "VARCHAR(100) NOT NULL DEFAULT ''");
  await ensureColumn("jobs", "created_by", "INT DEFAULT NULL");

  await promiseDb.query(`
    ALTER TABLE jobs
    MODIFY COLUMN title VARCHAR(180) NOT NULL,
    MODIFY COLUMN description TEXT NOT NULL,
    MODIFY COLUMN salary VARCHAR(100) NOT NULL
  `);

  await ensureColumn("applications", "resume_link", "VARCHAR(255) DEFAULT NULL");
  await ensureColumn("applications", "cover_letter", "TEXT");

  await promiseDb.query(`
    ALTER TABLE applications
    MODIFY COLUMN status ENUM('pending', 'reviewed', 'shortlisted', 'rejected') NOT NULL DEFAULT 'pending'
  `);

  if (!(await hasIndex("applications", "unique_application"))) {
    await promiseDb.query(`
      ALTER TABLE applications
      ADD CONSTRAINT unique_application UNIQUE (user_id, job_id)
    `);
  }
};

db.connect(async (err) => {
  if (err) {
    console.error("DB connection failed:", err);
    return;
  }

  console.log("MySQL Connected");

  try {
    await syncDatabase();
    console.log("Database schema ready");
  } catch (syncError) {
    console.error("Database sync failed:", syncError);
  }
});

export default db;
