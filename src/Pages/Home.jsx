import React from "react";
import Cabecalho from "../Components/Cabecalho";
import Categories from "../Components/Categories";
const Home = () => {
  const categorie = [
    {name:'popular',title:'Mais Populares',numCard:8},
    {name:'now_playing',title:'Em Cartaz',numCard:8},
    {name:'upcoming',title:'Lançamentos Futuros',numCard:8},
    {name:'top_rated',title:'Melhores Avaliados',numCard:8}
  ]
  return (
    <>
      {categorie.map(({name,title,numCard}) => <Categories name={name} title={title} numCard={numCard} key={title}/>)}
    </>
  );
};

export default Home;
