import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    fetch("http://localhost:3001/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    })
    .then(res => res.json())
    .then(data => {
      if (data.token) {
        localStorage.setItem("token", data.token);
        if (data.rol === "admin") {
          navigate("/admin");
        } else {
          navigate("/usuario");
        }
      } else {
        alert("Credenciales incorrectas");
      }
    })
    .catch(err => console.error(err));
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input 
          type="email" 
          placeholder="Correo" 
          value={email} 
          required   
          onChange={e => setEmail(e.target.value)} 
        />

        <input 
          type="password" 
          placeholder="Contraseña" 
          value={password} 
          required   
          onChange={e => setPassword(e.target.value)} 
        />

        <button type="submit">Iniciar sesión</button>
      </form>
    </div>
  );
}

export default Login;