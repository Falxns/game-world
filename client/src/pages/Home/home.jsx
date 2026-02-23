import "./home.css";
import React, { useState, useEffect } from "react";
import Filters from "../../components/Filters/filters";
import GameList from "../../components/GameList/gameList";
import { API_URL } from "../../config";

function Home() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  const updateGamesList = (games) => {
    setGames(games);
  };

  const loadAllGames = () => {
    fetch(`${API_URL}/games`)
      .then((res) => {
        res.json().then((games) => {
          setGames(games);
          setLoading(false);
        });
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadAllGames();
  }, []);

  document.title = "Game World";

  return (
    <>
      <h1 className="home__head-line">CATALOG</h1>
      <div className="home__cols-wrapper">
        <Filters
          updateGamesList={updateGamesList}
          loadAllGames={loadAllGames}
        />
        <GameList
          loading={loading}
          games={games}
          updateGamesList={updateGamesList}
        />
      </div>
    </>
  );
}

export default Home;
