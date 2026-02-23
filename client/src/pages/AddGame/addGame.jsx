import "./addGame.css";
import React, { useState, useContext, useRef } from "react";
import defaultImage from "../../assets/images/default-img.png";
import { useNavigate } from "react-router-dom";
import { userContext } from "../../context/user.context";
import { API_URL } from "../../config";

function AddGame() {
  const imgRef = useRef(null);
  const navigate = useNavigate();
  const { user } = useContext(userContext);

  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState("PC");
  const [genre, setGenre] = useState("Shooter");
  const [maturity, setMaturity] = useState("4");
  const [price, setPrice] = useState("0");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState({});

  const handleFileInput = (event) => {
    const fr = new FileReader();
    fr.onload = () => {
      imgRef.current.src = fr.result;
    };
    fr.readAsDataURL(event.target.files[0]);
    setImage(event.target.files[0]);
  };

  const handleButtonClick = () => {
    const fd = new FormData();
    fd.append("title", title);
    fd.append("platform", platform);
    fd.append("genre", genre);
    fd.append("maturity", maturity);
    fd.append("price", price);
    fd.append("desc", description);
    fd.append("image", image);
    fd.append("userId", user.data._id);

    fetch(`${API_URL}/games`, {
      method: "POST",
      body: fd,
      headers: {
        "x-auth-token": user.jwt,
      },
    })
      .then((res) => {
        res
          .json()
          .then((data) => {
            navigate("/games/" + data._id);
          })
          .catch((err) => console.log(err));
      })
      .catch((err) => console.log(err));
  };

  document.title = "Add game";

  return (
    <>
      <h1 className="add-game__head-line">Add game</h1>
      <div className="add-game__div">
        <div className="add-game__cols-wrapper">
          <div className="add-game__image-upload">
            <label htmlFor="image">
              <img
                className="image-upload__img"
                src={defaultImage}
                alt="default"
                id="add-game__image"
                ref={imgRef}
              />
            </label>
            <input
              onInput={handleFileInput}
              className="image-upload__input"
              type="file"
              id="image"
            />
          </div>
          <div className="add-game__col-form">
            <ul className="add-game__ul">
              <li className="add-game__li">
                <label className="add-game__label" htmlFor="title">
                  Title
                </label>
                <input
                  className="add-game__select"
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </li>
              <li className="add-game__li">
                <label className="add-game__label" htmlFor="platform">
                  Platform
                </label>
                <select
                  className="add-game__select"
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
              <li className="add-game__li">
                <label className="add-game__label" htmlFor="genre">
                  Genre
                </label>
                <select
                  className="add-game__select"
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
              <li className="add-game__li">
                <label className="add-game__label" htmlFor="maturity">
                  Maturity rating
                </label>
                <select
                  className="add-game__select"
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
              <li className="add-game__li">
                <label className="add-game__label" htmlFor="price">
                  Price
                </label>
                <input
                  className="add-game__select"
                  type="number"
                  id="price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </li>
            </ul>
          </div>
        </div>
        <div className="add-game__bottom">
          <div className="add-game__li">
            <label className="add-game__label" htmlFor="desc">
              Description
            </label>
            <textarea
              className="add-game__select"
              id="desc"
              cols="30"
              rows="10"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>
          <button
            onClick={handleButtonClick}
            className="add-game__button"
            id="add"
          >
            ADD
          </button>
        </div>
      </div>
    </>
  );
}

export default AddGame;
