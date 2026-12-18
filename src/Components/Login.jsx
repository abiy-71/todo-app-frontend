import React, {useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          identifier,
          password,
        }),
      });

      const data = await response.json();
      setMessage(data.message);

      if(response.ok) {
        localStorage.setItem("token", data.token);
        navigate('/tasks')
      }
    } catch (error) {
      console.log("Request failed:", error);
      setMessage("Something went wrong.");
    }

  }
  return (
    <div className="form-wrapper">
      <h2>Login Page</h2>
      <form onSubmit={handleLogin} className="lr-form">
        <label>Username/Email</label>
        <input
          type="text"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
        />
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p className="warning">{message}</p>
        <button>Login</button>

        <Link className='forgot-password-link' to='/forgot-password'>Forgot password?</Link>

        <p className="auth-footer">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login