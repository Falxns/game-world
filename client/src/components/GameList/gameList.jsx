import "./gameList.css";
import React from "react";
import GameCard from "../GameCard/gameCard";

function GameList({ loading, games, updateGamesList }) {
  const removeGame = (deletedId) => {
    const filteredGames = games.filter((game) => game._id !== deletedId);
    updateGamesList(filteredGames);
  };

  const renderGames = () => {
    if (loading) {
      return <h5 className="games-list__warning">Loading...</h5>;
    }

    if (games.length === 0) {
      return <h5 className="games-list__warning">There are no games :c</h5>;
    }

    return games.map((game) => (
      <GameCard key={game._id} gameData={game} removeGame={removeGame} />
    ));
  };

  return <div className="games-list">{renderGames()}</div>;
}

export default GameList;
