import React, { useEffect } from "react";
import Home from "./Pages/Home";
import Search from "./Pages/Search";
import Detail from "./Pages/Detail";
import Categorie from "./Pages/Categorie";
import { Routes, Route } from "react-router-dom";
import Cabecalho from "./Components/Cabecalho";
import PageNotFound from "./Components/PageNotFound";
const App = () => {
  useEffect(() => {
    localStorage.setItem(
      "popular",
      JSON.stringify({
        name: "popular",
        title: "Mais Populares",
        numCard: 20,
      })
    );
    localStorage.setItem(
      "now_playing",
      JSON.stringify({
        name: "now_playing",
        title: "Em Cartaz",
        numCard: 20,
      })
    );
    localStorage.setItem(
      "upcoming",
      JSON.stringify({
        name: "upcoming",
        title: "Lançamentos Futuros",
        numCard: 20,
      })
    );
    localStorage.setItem(
      "top_rated",
      JSON.stringify({
        name: "top_rated",
        title: "Melhor Avalidados",
        numCard: 20,
      })
    );
  }, []);

  return (
    <>
      <Cabecalho />
      <Routes>
        {/* Rotas Fixas */}
        <Route path="/" element={<Home />}></Route>

        {/* Rotas Dinâmicas */}
        <Route path="/search/:query" element={<Search />}></Route>
        <Route path="/Categorie/:genero" element={<Categorie />}></Route>
        <Route path="/Detail/:id" element={<Detail />}></Route>
        <Route path="*" element={<PageNotFound />}></Route>
      </Routes>
      <footer>
        <div></div>
        <p>Todos direitos reservados, @ Edson Caolo</p>
        <div></div>
      </footer>
    </>
  );
};
export default App;
