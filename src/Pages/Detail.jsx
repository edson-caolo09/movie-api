import React, { useEffect, useState } from "react";
import PageNotFound from "../Components/PageNotFound";
import { useParams } from "react-router-dom";

const Detail = () => {
  const [details, setDetails] = useState();
  const api_key = import.meta.env.VITE_API_KEY;
  const { id } = useParams();
  useEffect(() => {
    async function getDetails() {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${api_key}&language=pt-BR`
      );
      if (response.status === 200) {
        const json = await response.json();
        setDetails(json);
      } else {
        setDetails(null);
      }
    }
    getDetails();
  }, [id]);
  
  if (!details) return <PageNotFound />;

  return (
    <>
      <div className="detail interface">
        <div
          className="poster"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/w500${details.poster_path})`,
          }}
        ></div>
        <div className="property">
          <h1>{details.title}</h1>
          <p>
            Data de Lançamento:{" "}
            {details.release_date ? details.release_date : "N/A"}
          </p>
          <p className="descricao">{details.overview}</p>
          <div className="generos">
            <h2>Generos</h2>
            <div>
              {details.genres.map((item) => (
                <button key={item.id}>{item.name}</button>
              ))}
            </div>
          </div>
          <p className="classificacao">
            {" "}
            Classificação: {Math.round(details.vote_average)}/10{" "}
          </p>
        </div>
      </div>
    </>
  );
};

export default Detail;