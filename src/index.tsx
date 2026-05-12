import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AnimaProvider } from '@animaapp/playground-react-sdk';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AnimaProvider>
        <App />
      </AnimaProvider>
    </BrowserRouter>
  </React.StrictMode>,
);