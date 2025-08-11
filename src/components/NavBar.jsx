import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NavBar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Leaderboard
        </Link>
        <div className="collapse navbar-collapse show">
          <ul className="navbar-nav me-auto">
            {user && (
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Dashboard
                </Link>
              </li>
            )}
          </ul>
          <div className="d-flex">
            {user ? (
              <>
                <span className="navbar-text me-3">{user.email}</span>
                <button
                  className="btn btn-outline-light btn-sm"
                  onClick={() => {
                    logout();
                    nav("/login");
                  }}
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-light btn-sm me-2" to="/login">
                  Log in
                </Link>
                <Link className="btn btn-primary btn-sm" to="/signup">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
