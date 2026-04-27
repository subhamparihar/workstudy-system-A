import { useEffect, useState } from "react";
import api from "../services/api";

const initialJob = {
  title: "",
  company: "",
  location: "",
  salary: "",
  category: "",
  description: "",
};

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    counts: { jobs: 0, applications: 0, users: 0 },
    featuredJobs: [],
  });
  const [applications, setApplications] = useState([]);
  const [job, setJob] = useState(initialJob);
  const [message, setMessage] = useState("");

  const loadData = async () => {
    try {
      const [dashboardRes, applicationsRes] = await Promise.all([
        api.get("/work/dashboard"),
        api.get("/applications"),
      ]);
      setStats(dashboardRes.data);
      setApplications(applicationsRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const createJob = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const { data } = await api.post("/jobs", job);
      setMessage(data.message || "Job created successfully");
      setJob(initialJob);
      loadData();
    } catch (error) {
      setMessage(
        error.response?.data?.error ||
          error.response?.data?.message ||
          "Could not create job"
      );
    }
  };

  const changeStatus = async (id, status) => {
    try {
      await api.patch(`/applications/${id}/status`, { status });
      loadData();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="page-shell admin-layout">
      <section className="form-card">
        <h2>Admin Dashboard</h2>
        <p>Create jobs and manage applications.</p>

        <div className="admin-stats">
          <div className="mini-stat"><strong>{stats.counts.jobs}</strong><span>Jobs</span></div>
          <div className="mini-stat"><strong>{stats.counts.applications}</strong><span>Applications</span></div>
          <div className="mini-stat"><strong>{stats.counts.users}</strong><span>Users</span></div>
        </div>

        <form onSubmit={createJob} className="form-grid">
          <input placeholder="Job title" value={job.title} onChange={(e) => setJob({ ...job, title: e.target.value })} required />
          <input placeholder="Company" value={job.company} onChange={(e) => setJob({ ...job, company: e.target.value })} required />
          <input placeholder="Location" value={job.location} onChange={(e) => setJob({ ...job, location: e.target.value })} required />
          <input placeholder="Salary" value={job.salary} onChange={(e) => setJob({ ...job, salary: e.target.value })} required />
          <input placeholder="Category" value={job.category} onChange={(e) => setJob({ ...job, category: e.target.value })} required />
          <textarea rows="5" placeholder="Description" value={job.description} onChange={(e) => setJob({ ...job, description: e.target.value })} required />
          <button className="primary-btn" type="submit">Create Job</button>
        </form>

        {message && <p className="status-text">{message}</p>}
      </section>

      <section className="table-card">
        <h3>All Applications</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Job</th>
                <th>Resume</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id}>
                  <td>{app.user_name}</td>
                  <td>{app.email}</td>
                  <td>{app.job_title}</td>
                  <td>
                    <a href={app.resume_link} target="_blank" rel="noreferrer">
                      View Resume
                    </a>
                  </td>
                  <td>
                    <select
                      value={app.status}
                      onChange={(e) => changeStatus(app.id, e.target.value)}
                    >
                      <option value="pending">pending</option>
                      <option value="reviewed">reviewed</option>
                      <option value="shortlisted">shortlisted</option>
                      <option value="rejected">rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
