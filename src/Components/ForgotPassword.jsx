import React, {useState} from 'react'

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState({
      text: "",
      type: "",
    });

    const handleForgotPassword = async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:3000/auth/forgot-password", {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json'
            },

            body: JSON.stringify({
                email,
            })
        });

        const data = await response.json();

        if (!response.ok) {
          setMessage({
            text: data.message,
            type: "error",
          });
          return;
        }

        setMessage({
            text: data.message,
            type: "success",
        })
    }
    
  return (
    <div className="form-wrapper">
      <form onSubmit={handleForgotPassword} className="lr-form">
        <label>Email</label>
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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

export default ForgotPassword