import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import Footer from './components/compartilhado/Footer.jsx';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "flag-icons/css/flag-icons.min.css";

import NavBar from './components/compartilhado/Nav.jsx';

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./frontend/entrada";
import Marketplace from "./frontend/vendas/marketplace";
import Forum from "./frontend/feed/forum";
import FaceMessage from "./frontend/conversa/facemessage";
import Sobre from './frontend/sobre/sobre.jsx';
import Termos from './frontend/termos-e-condicoes/termos.jsx';
import Direitos from './frontend/direitos/direitos.jsx';
import Privacidade from './frontend/privacidade/privacidade.jsx';
import Cookies from './frontend/cookies/cookies.jsx';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <NavBar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/vendas" element={<Marketplace />} />
          <Route path="/feed" element={<Forum />} />
          <Route path="/conversa" element={<FaceMessage />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/termos-e-condicoes" element={<Termos />} />
          <Route path="/direitos" element={<Direitos />} />
          <Route path="/privacidade" element={<Privacidade />} />
          <Route path="/cookies" element={<Cookies />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
