import React from "react";
import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { useNavigate, Link } from "react-router-dom";

const Cabecalho = () => {
  const stringSearch = useRef();
  const navigate = useNavigate();

  function pesquisa() {
    const query = stringSearch.current.value.trim();
    if (query && query !== "." &&  query !== "%") {
      navigate(`/search/${query}`);
    }
    // Limpa o input independentemente do resultado da busca.
    stringSearch.current.value = "";
  }
  return (
    <div className="cabecalho">
      <div className="topo interface">
        <h1>
          <Link to="/">{"movie api".toUpperCase()}</Link>
        </h1>
        <div className="search">
          <div className="form">
            <input
              type="text"
              placeholder="Pesquise um filme"
              ref={stringSearch}
              onKeyDown={(e) => (e.key === "Enter" ? pesquisa() : null)}
            />
            <button onClick={pesquisa}>
              {" "}
              <FontAwesomeIcon icon={faMagnifyingGlass} />{" "}
            </button>
          </div>
          <div className="line"></div>
        </div>
      </div>
    </div>
  );
};

export default Cabecalho;
