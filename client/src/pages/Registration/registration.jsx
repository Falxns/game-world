import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { userContext } from "../../context/user.context";
import { API_URL } from "../../config";
import "./registration.css";

function Registration() {
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminChecked, setAdminChecked] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  
  const { setUser } = useContext(userContext);
  const navigate = useNavigate();

  const handleIsAdminChange = (e) => {
    setAdminChecked(e.target.checked);
  };

  const handleButtonClick = () => {
    const fd = new FormData();
    fd.append("nickname", nickname);
    fd.append("email", email);
    fd.append("password", password);

    if (adminChecked) {
      fd.append("isAdmin", true);
      fd.append("adminPassword", adminPassword);
    } else {
      fd.append("isAdmin", false);
    }

    fetch(`${API_URL}/registration`, {
      method: "POST",
      body: fd,
    })
      .then((res) => {
        if (!res.ok) {
          return res.json().then(data => {
            alert(data.error || "Registration failed");
            throw new Error(data.error);
          });
        }
        const token = res.headers.get("x-auth-token");
        return res.json().then((data) => {
          const user = { data, jwt: token };
          setUser(user);
          localStorage.setItem("user", JSON.stringify(user));
          navigate("/");
        });
      })
      .catch((err) => console.log(err));
  };

  document.title = "Sign up";

  return (
    <>
      <h1 className="registration__header">Registration</h1>
      <div className="registration__container">
        <label className="container__label" htmlFor="nickname">
          Nickname:
        </label>
        <input
          className="container__input"
          type="text"
          id="nickname"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
        />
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
        <label className="container__label" htmlFor="isAdmin">
          Admin?
        </label>
        <input
          className="container__checkbox"
          type="checkbox"
          id="isAdmin"
          onChange={handleIsAdminChange}
        />
        {adminChecked && (
          <>
            <label className="container__label" htmlFor="adminPassword">
              Admin password
            </label>
            <input
              className="container__input"
              type="password"
              id="adminPassword"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
            />
          </>
        )}
        <button className="container__button" onClick={handleButtonClick}>
          Submit
        </button>
      </div>
    </>
  );
}

export default Registration;
