import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom";
import DiesContextProvider from './context/DiseaseContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
      <DiesContextProvider>
        <App />
      </DiesContextProvider>
      </BrowserRouter>
  </StrictMode>,
)
