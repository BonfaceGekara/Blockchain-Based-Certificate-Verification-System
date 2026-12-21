import axios from 'axios';
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/authContext.jsx';

axios.defaults.baseURL = 'https://blockchain-based-certificate-16ba.onrender.com';
axios.defaults.withCredentials = true;

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <App />
      <Toaster position='top-center' />
    </AuthProvider>
  </BrowserRouter>,
)
