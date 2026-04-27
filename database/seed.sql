USE workstudy_db;

INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@workstudy.com', '$2b$10$0n2L7k3D9fU7z7Q0jJm6Le8EpoQj5QfM3Y2tKXnYl8Q4Qk1hBxD8S', 'admin');

INSERT INTO jobs (title, company, location, salary, category, description, created_by) VALUES
('Frontend React Developer', 'PixelCraft', 'Bangalore', '8 LPA', 'Frontend', 'Build responsive React interfaces and improve user experience.', 1),
('Backend Node.js Engineer', 'CloudNova', 'Hyderabad', '10 LPA', 'Backend', 'Develop APIs, connect MySQL, and optimize server performance.', 1),
('Full Stack Developer', 'LaunchBridge', 'Chennai', '12 LPA', 'Full Stack', 'Work across React, Node.js, Express, and MySQL for scalable products.', 1),
('UI/UX Designer', 'BrightMint', 'Remote', '7 LPA', 'Design', 'Design beautiful, modern, and accessible digital products.', 1),
('Data Analyst', 'InsightLoop', 'Pune', '9 LPA', 'Analytics', 'Analyze business data and create dashboards for decision making.', 1);
