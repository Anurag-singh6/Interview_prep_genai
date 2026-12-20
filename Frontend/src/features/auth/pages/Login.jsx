import { useState } from "react";
import "../auth.form.scss";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import loader from "../../../assets/loader/loading.gif";
import { validateEmail } from "../utils/validation.js";

const Login = () => {
  const { loading, handleLogin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = { email: validateEmail(email) };
    if (!password) nextErrors.password = "Password is required.";
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    const authenticatedUser = await handleLogin({ email: email.trim(), password });
    if (authenticatedUser) {
      navigate("/home");
    }
  };
  if (loading) {
    return (
      <main>
        <img src={loader} alt="Loading..." />
      </main>
    );
  }

  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>

        <form onSubmit={handleSubmit} autoComplete="off" noValidate>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter email address"
              value={email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((current) => ({ ...current, email: "" }));
              }}
            />
            {errors.email && <small className="field-error" id="email-error" role="alert">{errors.email}</small>}
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Enter password"
              value={password}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors((current) => ({ ...current, password: "" }));
              }}
            />
            {errors.password && <small className="field-error" id="password-error" role="alert">{errors.password}</small>}
          </div>
          <button className="button primary-button">Login</button>
        </form>
        <p>
          Already have an account? <Link to={"/register"}>Register</Link>
        </p>
      </div>
    </main>
  );
};

export default Login;
