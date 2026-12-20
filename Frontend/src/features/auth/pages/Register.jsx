import { useState } from "react";
import { Link, useNavigate } from "react-router";
import "../auth.form.scss";
import { useAuth } from "../hooks/useAuth.js";
import loader from "../../../assets/loader/loading.gif";
import { validateEmail, validatePassword, validateUsername } from "../utils/validation.js";

const Register = () => {
  const { loading, handleRegister } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});


  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {
      username: validateUsername(username),
      email: validateEmail(email),
      password: validatePassword(password),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    await handleRegister({ username: username.trim(), email: email.trim(), password });
    navigate("/home");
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
        <h1>Register</h1>

        <form onSubmit={handleSubmit} autoComplete="off" noValidate>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              name="username"
              id="username"
              placeholder="Enter username"
              value={username}
              aria-invalid={Boolean(errors.username)}
              aria-describedby={errors.username ? "username-error" : undefined}
              onChange={(e) => {
                setUsername(e.target.value);
                setErrors((current) => ({ ...current, username: "" }));
              }}
            />
            {errors.username && <small className="field-error" id="username-error" role="alert">{errors.username}</small>}
          </div>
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
          <button className="button primary-button">Register</button>
        </form>
        <p>
          Already have an account? <Link to={"/login"}>Login</Link>
        </p>
      </div>
    </main>
  );
};

export default Register;
