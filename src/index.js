import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './Header.css';
import './Middle.css';
import './Footer.css';
import Header from './Header';

import Middle from './Middle';
import Footer from './Footer';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Header/>
    <Middle />
    <Footer/>
  </React.StrictMode>
);

reportWebVitals();
