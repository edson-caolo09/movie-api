import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const Card = ({ title, ano, vote, descricao, img, id }) => {

  function limitarTexto (texto){
    if (texto.length > 500){
      return texto.slice(0,500) + "..."
    }else{
      return texto
    }
  }
  return (
    <div
      className="card"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/w500${img})`,
      }}
    >
      <h2>{title}</h2>
      <div className="nums">
        {" "}
        <div className="ano">{ano}</div>
        <div className="voto">
          {vote} <FontAwesomeIcon icon={faStar} />{" "}
        </div>
      </div>
      <div className="overlay">
        <Link to={`/Detail/${id}`}>detalhes</Link>
        <p title={descricao.length > 500 ? descricao : ""}>{limitarTexto(descricao)}</p>
      </div>
    </div>
  );
};

export default Card;