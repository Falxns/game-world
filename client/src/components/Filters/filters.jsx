import "./filters.css";
import React, { useState } from "react";
import { API_URL } from "../../config";

function Filters({ updateGamesList, loadAllGames }) {
  const [platform, setPlatform] = useState("PC");
  const [genre, setGenre] = useState("Shooter");
  const [maturity, setMaturity] = useState("4");

  const handleGameFilter = () => {
    fetch(
      `${API_URL}/games?platform=${platform}&genre=${genre}&maturity=${maturity}`
    )
      .then((res) => {
        res
          .json()
          .then((data) => {
            updateGamesList(data);
          })
          .catch((err) => console.log(err));
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="filters">
      <ul className="filters__ul">
        <li className="filters__li">
          <label className="li__label" htmlFor="platform">
            Platform
          </label>
          <select
            className="li__select"
            id="platform"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
          >
            <option value="PC">PC</option>
            <option value="Xbox">Xbox</option>
            <option value="Playstation">Playstation</option>
            <option value="Nintendo Switch">Nintendo Switch</option>
          </select>
        </li>
        <li className="filters__li">
          <label className="li__label" htmlFor="genre">
            Genre
          </label>
          <select
            className="li__select"
            id="genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="Shooter">Shooter</option>
            <option value="RPG">RPG</option>
            <option value="Strategy">Strategy</option>
            <option value="Racing">Racing</option>
            <option value="Roguelike">Roguelike</option>
            <option value="Simulator">Simulator</option>
            <option value="Visual Novel">Visual Novel</option>
          </select>
        </li>
        <li className="filters__li">
          <label className="li__label" htmlFor="maturity">
            Maturity rating
          </label>
          <select
            className="li__select"
            id="maturity"
            value={maturity}
            onChange={(e) => setMaturity(e.target.value)}
          >
            <option value="4">4+</option>
            <option value="12">12+</option>
            <option value="16">16+</option>
            <option value="18">18+</option>
          </select>
        </li>
      </ul>
      <button onClick={handleGameFilter} className="filters__button">
        Apply
      </button>
      <button onClick={loadAllGames} className="filters__button">
        Reset
      </button>
    </div>
  );
}

export default Filters;
