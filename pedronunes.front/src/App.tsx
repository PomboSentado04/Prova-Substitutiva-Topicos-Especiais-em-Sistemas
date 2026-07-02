import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Listar from './components/pages/pressao/Listar';
import Cadastrar from './components/pages/pressao/Cadastrar';
import ListarPorClassificacao from './components/pages/pressao/ListarPorClassificacao';
import Alterar from './components/pages/pressao/Alterar';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/pages/pressao/cadastrar">Cadastrar Pressão</Link>
            </li>
            <li>
              <Link to="/pages/pressao/listarPorClassificacao">Listar por Classificação</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<Listar/>}/>
          <Route path="/pages/pressao/cadastrar" element={<Cadastrar/>} />
          <Route path="/pages/pressao/listarPorClassificacao" element={<ListarPorClassificacao/>} />
          <Route path="/pages/pressao/alterar/:id" element={<Alterar/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
