import React, {useState} from 'react'
import { useParams } from 'react-router-dom';
import { useNavigate  } from 'react-router-dom';

const ResetPassword = () => {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState({
      text: "",
      type: "",
    });

    const navigate = useNavigate();

    const { token } = useParams();

    const handleResetPassword = async (e) => {
      e.preventDefault();

      if (password !== confirmPassword) {
        setMessage({
          text: "Passwords do not match.",
          type: "error",
        });

        setTimeout(() => {
          setMessage("");
        }, 5000);

        return;
      }

      try {
        const response = await fetch(
          `http://localhost:3000/auth/reset-password/${token}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              password,
            }),
          },
        );

        const data = await response.json();

        if (!response.ok) {
          setMessage({
            text: data.message,
            type: "error"
          });
          return;
        }

        setMessage({
            text: data.message,
            type: "success"
        });

        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } catch (error) {
        console.log(error);
        setMessage({
          text: "Something went wrong.",
          type: "error",
        });
      }
    };

  return (
    <div className="form-wrapper">
      <form onSubmit={handleResetPassword} className="lr-form">
        <label>New password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <label>Confirm password</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <p
          className={
            message.type === "error" ? "warning" : "success-message"
          }
        >
          {message.text}
        </p>

        <button>Submit</button>
      </form>
    </div>
  );
}

export default ResetPassword