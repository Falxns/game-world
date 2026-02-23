import "./App.css";
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer/footer";
import Header from "./components/Header/header";
import Home from "./pages/Home/home";
import AddGame from "./pages/AddGame/addGame";
import Game from "./pages/Game/game";
import Login from "./pages/Login/login";
import Registration from "./pages/Registration/registration";
import { userContext } from "./context/user.context";
import Admin from "./pages/Admin/Admin";

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  return (
    <userContext.Provider value={{ user, setUser }}>
      <Router>
        <div className="content">
          <Header />
          <Routes>
            <Route path="/admin" element={<Admin />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/login" element={<Login />} />
            <Route path="/addgame" element={<AddGame />} />
            <Route path="/games/:gameId" element={<Game />} />
            <Route path="/" element={<Home />} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </userContext.Provider>
  );
}

export default App;
