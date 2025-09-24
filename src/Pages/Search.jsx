import React, { useEffect, useState } from "react";
import Cabecalho from "../Components/Cabecalho";
import PageNotFound from "../Components/PageNotFound";
import { useParams } from "react-router-dom";
import Card from "../Components/Card";
const Search = () => {
  const [result, setResults] = useState();
  const { query } = useParams();
  const api_key = import.meta.env.VITE_API_KEY;
  useEffect(() => {
    async function getSearch() {
      const data = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${api_key}&language=pt-BR&query=${query}&page=1`
      );
      const { results } = await data.json();
      results.length > 0 ? setResults(results) : setResults(null);
    }
    getSearch();
  }, [query]);

  if (!result) return <PageNotFound name={query} />
  return (
    <>
      <div className="categorie interface">
        <h1>{`Resultados para "${query}"`}</h1>
        <div className="container-card">
          {result.map(
            ({
              id,
              release_date,
              vote_average,
              poster_path,
              overview,
              title,
            }) => {
              const ano = release_date ? release_date.split("-")[0]:'N/A';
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
      </div>
    </>
  );
};

export default Search;
