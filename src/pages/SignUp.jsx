import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function SignUp() {
  const { signup } = useAuth();
  const nav = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    signup(email);
    nav("/");
  };

  return (
    <div className="container py-5" style={{ maxWidth: 420 }}>
      <h3 className="mb-4">Sign up</h3>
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
        <button className="btn btn-success w-100">Create account</button>
        <p className="text-center small mb-0">
          Have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}
