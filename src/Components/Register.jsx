import React, {useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Register = () => {
const [username, setUsername] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [message, setMessage] = useState("");

const navigate = useNavigate();

const handleRegister = async (e) => {

    e.preventDefault();

    try {
        const response = await fetch("http://localhost:3000/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            username,
            email,
            password,
          }),
        });

        const data = await response.json();
        setMessage(data.message);

        if(response.ok) {
            navigate('/login')
        }
    } catch (error) {
        console.log("Request failed:", error);
        setMessage("Something went wrong.");
    }

}

  return (
    <div className="form-wrapper">
      <h2>Registration Page</h2>
      <form onSubmit={handleRegister} className="lr-form">
        <label htmlFor="">Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <label htmlFor="">Email</label>
        <input
          type="text"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label htmlFor="">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p className='warning'>{message}</p>
        <button>Register</button>

        <p className='auth-footer'>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register