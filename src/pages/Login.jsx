import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    login(email);
    nav("/");
  };

  return (
    <div className="container py-5" style={{ maxWidth: 420 }}>
      <h3 className="mb-4">Log in</h3>
      <form className="vstack gap-3" onSubmit={onSubmit}>
        <input
          className="form-control"
          name="email"
          type="email"
          placeholder="Email"
          required
        />
        <input
          className="form-control"
          name="password"
          type="password"
          placeholder="Password"
          required
        />
        <button className="btn btn-primary w-100">Log in</button>
        <p className="text-center small mb-0">
          No account? <Link to="/signup">Create one</Link>
        </p>
      </form>
    </div>
  );
}
