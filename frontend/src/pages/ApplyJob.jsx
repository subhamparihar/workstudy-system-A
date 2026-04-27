import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

export default function ApplyJob() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    resumeLink: "",
    coverLetter: "",
  });
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const { data } = await api.post(`/applications/apply/${jobId}`, form);
      setMessage(data.message || "Application submitted successfully");
      setForm({ resumeLink: "", coverLetter: "" });
      setTimeout(() => navigate("/"), 1000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not apply");
    }
  };

  return (
    <main className="page-shell narrow-shell">
      <div className="form-card">
        <h2>Apply for Job</h2>
        <p>Send your application details.</p>

        <form onSubmit={handleSubmit} className="form-grid">
          <input
            type="url"
            placeholder="Resume link"
            value={form.resumeLink}
            onChange={(e) => setForm({ ...form, resumeLink: e.target.value })}
            required
          />
          <textarea
            rows="6"
            placeholder="Cover letter"
            value={form.coverLetter}
            onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
            required
          />
          <button className="primary-btn" type="submit">
            Submit Application
          </button>
        </form>

        {message && <p className="status-text">{message}</p>}
      </div>
    </main>
  );
}
