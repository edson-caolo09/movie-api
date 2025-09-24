import React from "react";
import Categories from "../Components/Categories";
import { useLocation } from "react-router-dom";
import PageNotFound from "../Components/PageNotFound";
const Categorie = () => {
  const path = useLocation().pathname;
  const name = path.split("/")[2];
  if (localStorage.getItem(name) === null) return <PageNotFound name={name}/>;
  
  const { title, numCard } = JSON.parse(localStorage.getItem(name));
  return (
    <>
      <Categories name={name} title={title} numCard={numCard} />
    </>
  );
};

export default Categorie;
