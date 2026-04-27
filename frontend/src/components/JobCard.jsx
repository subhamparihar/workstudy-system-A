import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return (
    <article className="job-card">
      <div className="job-tag">{job.category}</div>
      <h3>{job.title}</h3>
      <p className="job-desc">{job.description}</p>

      <div className="job-meta">
        <span>{job.company}</span>
        <span>{job.location}</span>
        <span>{job.salary}</span>
      </div>

      <div className="job-actions">
        <Link className="primary-btn small-btn" to={`/apply/${job.id}`}>
          Apply Now
        </Link>
      </div>
    </article>
  );
}
