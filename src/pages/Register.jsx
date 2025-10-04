import {useState} from  "react";
import axios from "axios";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] =useState("");
    const [message, setMessage] =useState("");

    const handleSubmit=async (e) => {
        e.preventDefault();
        try {
        const res= await axios.post("http://localhost:5000/api/auth/register", {
            name,
            email,
            password
        });
        setMessage(res.data.message || "User registered successfully!");

        if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        window.location.reload();
      }

    } catch(err) {
      setMessage(err.response?.data?.message || "Error registering user");
    }
  };

  return (
    <div className="auth-form">
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Name" value={name}
             onChange={(e) => setName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} 
          onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} 
          onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" className="btn">Register</button>
      </form>
      <p>{message}</p>
    </div>
  );
}

export default Register;
