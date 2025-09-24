import React, { useEffect, useState } from "react";
import Card from "./Card";
import { Link, useLocation } from "react-router-dom";
import PageNotFound from "./PageNotFound";
const Categories = ({ name, title, numCard }) => {
  const [dataCategorie, setDataCategorie] = useState();
  const path = useLocation().pathname;
  useEffect(() => {
    async function getMostPopular() {
      const api_key = import.meta.env.VITE_API_KEY;
      const data = await fetch(
        `https://api.themoviedb.org/3/movie/${name}?api_key=${api_key}&language=pt-BR&page=1`
      );
      if (data.status === 200) {
        const { results } = await data.json();
        setDataCategorie(results);
      } else {
        setDataCategorie("");
      }
    }
    getMostPopular();
  }, [name]);
  
  if (!dataCategorie) return null;
  if (dataCategorie === "") return <PageNotFound name={name}/>;

  return (
    <div className="categorie interface">
      <h1>{title}</h1>
      <div className="container-card">
        {dataCategorie
          .slice(0, numCard)
          .map(
            ({
              id,
              release_date,
              vote_average,
              poster_path,
              overview,
              title,
            }) => {
              const ano = release_date.split("-")[0];
              const vote = Math.round(vote_average);
              return (
                <Card
                  key={id}
                  id={id}
                  ano={ano}
                  vote={vote}
                  descricao={overview}
                  img={poster_path}
                  title={title}
                />
              );
            }
          )}
      </div>
      {path === "/" && (
        <Link to={`/Categorie/${name}`} className="link-categorie">
          ver mais »»{" "}
        </Link>
      )}
    </div>
  );
};

export default Categories;
