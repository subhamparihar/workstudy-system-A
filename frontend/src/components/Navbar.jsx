import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <div className="brand-mark">WS</div>
        <div>
          <h3>WorkStudy</h3>
          <span>Smart hiring platform</span>
        </div>
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/jobs">Jobs</NavLink>
        {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
      </nav>

      <div className="nav-actions">
        {user ? (
          <>
            <div className="user-pill">
              <span>{user.name}</span>
            </div>
            <button
              className="ghost-btn"
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="ghost-btn" to="/login">Login</Link>
            <Link className="primary-btn small-btn" to="/register">Register</Link>
          </>
        )}
      </div>
    </header>
  );
}
