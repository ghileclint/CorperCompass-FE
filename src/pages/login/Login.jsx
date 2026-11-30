import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import styles from "../login/css/login.module.css";
import Button from "../../components/Button";
import logo from "../../assets/images/logo2.png";
import { ROUTES } from "../../routes/routePaths";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { handleLogin } = useAuth();

  const loginBtn = async (e) => {
    e.preventDefault();
    setError("");

    const formData = { email: email.trim(), password: password };

    try {
      await handleLogin(formData);
      navigate(ROUTES.DASHBOARD);
    } catch (error) {
      setError(error.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.headingContainer}>
        <div className={styles.img}>
          <img src={logo} alt="logo" />
        </div>
        <h3 className={styles.heading}>Welcome back</h3>
        <p className={styles.text}>Log in to your account</p>
      </div>

      <div className={styles.form}>
        <form className={styles.loginInfo}>
          <div className={styles.info}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
          </div>

          <div className={styles.info}>
            <input
              type="password"
              value={password}
              placeholder="Enter your password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error ? <p style={{ color: "red" }}>{error}</p> : ""}

          <Link to="" className={styles.forgetPassword}>
            Forgot password?
          </Link>

          <div className={styles.btnContainer}>
            <Button
              type="submit"
              text="Login"
              filled="btnFilled"
              onClick={loginBtn}
            />

            <div className={styles.divider}>
              <span>or</span>
            </div>
            <Button text="Login as Vendor" />
          </div>
        </form>
      </div>

      <div className={styles.footer}>
        <p>
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
