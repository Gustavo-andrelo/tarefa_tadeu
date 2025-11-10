import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Importa nosso CSS global
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // Remova o StrictMode para evitar chamadas duplas de API no modo de dev
  // <React.StrictMode>
    <App />
  // </React.StrictMode>
);