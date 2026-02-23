import "./gameCard.css";
import React, { useContext } from "react";
import freePrice from "../../assets/icons/free.svg";
import { Link } from "react-router-dom";
import { userContext } from "../../context/user.context";
import { API_URL } from "../../config";

function GameCard({ gameData, removeGame }) {
  const { user } = useContext(userContext);

  const renderPrice = () => {
    if (gameData.price === 0) {
      return <img src={freePrice} alt="free" className="card__price_free" />;
    }
    return <p className="card__price">${gameData.price}</p>;
  };

  const handleGameDeletion = () => {
    fetch(`${API_URL}/games/${gameData._id}`, {
      method: "DELETE",
      headers: {
        "x-auth-token": user.jwt,
      },
    })
      .then((res) => {
        res
          .json()
          .then((data) => {
            removeGame(data._id);
          })
          .catch((err) => console.log(err));
      })
      .catch((err) => console.log(err));
  };

  const renderDeleteButton = () => {
    if (user && (user.data.isAdmin || user.data._id === gameData.userId)) {
      return (
        <button
          onClick={handleGameDeletion}
          className="card__button_delete"
        />
      );
    }
    return null;
  };

  return (
    <div className="games-list__card">
      {renderDeleteButton()}
      <Link to={"/games/" + gameData._id}>
        <img src={gameData.imageUrl} alt="game" className="card__img" />
        <p className="card__title">{gameData.title}</p>
        {renderPrice()}
      </Link>
    </div>
  );
}

export default GameCard;
