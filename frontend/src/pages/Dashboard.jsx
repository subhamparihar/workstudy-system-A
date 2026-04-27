import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../hooks/useAuth";
import JobCard from "../components/JobCard";

export default function Dashboard() {
  const { token } = useAuth();
  const [data, setData] = useState({
    counts: { jobs: 0, applications: 0, users: 0 },
    featuredJobs: [],
  });
  const [myApplications, setMyApplications] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const dashboardRes = await api.get("/work/dashboard");
        setData(dashboardRes.data);

        if (token) {
          const myAppRes = await api.get("/applications/my");
          setMyApplications(myAppRes.data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    loadData();
  }, [token]);

  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <span className="hero-badge">Real-time career platform</span>
          <h1>Apply for jobs, manage applications, and track everything in one place.</h1>
          <p>Your inputs now save into MySQL and appear back on the dashboard.</p>
        </div>

        <div className="hero-panel">
          <div className="stat-card"><strong>{data.counts.jobs}</strong><span>Open Jobs</span></div>
          <div className="stat-card"><strong>{data.counts.applications}</strong><span>Total Applications</span></div>
          <div className="stat-card"><strong>{data.counts.users}</strong><span>Users</span></div>
        </div>
      </section>

      <section className="section-head">
        <div>
          <h2>Featured Jobs</h2>
          <p>Latest jobs from database</p>
        </div>
      </section>

      <section className="jobs-grid">
        {data.featuredJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </section>

      {token && (
        <>
          <section className="section-head">
            <div>
              <h2>My Applications</h2>
              <p>These are your saved applications</p>
            </div>
          </section>

          <section className="table-card">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Job</th>
                    <th>Company</th>
                    <th>Status</th>
                    <th>Applied On</th>
                  </tr>
                </thead>
                <tbody>
                  {myApplications.map((item) => (
                    <tr key={item.id}>
                      <td>{item.job_title}</td>
                      <td>{item.company}</td>
                      <td>{item.status}</td>
                      <td>{new Date(item.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </main>
  );
}
