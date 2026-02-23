import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { userContext } from "../../context/user.context";
import { API_URL } from "../../config";
import "./login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const { setUser } = useContext(userContext);
  const navigate = useNavigate();

  const handleButtonClick = () => {
    const fd = new FormData();
    fd.append("email", email);
    fd.append("password", password);

    fetch(`${API_URL}/login`, {
      method: "POST",
      body: fd,
    })
      .then((res) => {
        const token = res.headers.get("x-auth-token");
        res
          .json()
          .then((data) => {
            const user = { data, jwt: token };
            setUser(user);
            localStorage.setItem("user", JSON.stringify(user));
            navigate("/");
          })
          .catch(() => alert("Wrong email or password!"));
      })
      .catch((err) => console.log(err));
  };

  document.title = "Login";

  return (
    <>
      <h1 className="login__header">Login</h1>
      <div className="login__container">
        <label className="container__label" htmlFor="email">
          Email:
        </label>
        <input
          className="container__input"
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label className="container__label" htmlFor="password">
          Password:
        </label>
        <input
          className="container__input"
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="container__button" onClick={handleButtonClick}>
          Sign in
        </button>
      </div>
    </>
  );
}

export default Login;
