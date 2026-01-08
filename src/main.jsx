import { StrictMode, /*createContext,*/ useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Auth from './components/auth.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { CookiesProvider } from 'react-cookie';

// Create a Context for the auth token
// export const TokenContext = createContext(null);

const router = createBrowserRouter([
  { path: "/", element: <App />},
  { path: "/auth", element: <Auth />},
]);

const Router = () => {
  // State to hold the auth token
  const [token, setToken] = useState(null);
  // Provide the token and setToken function to the rest of the app
  return (
  // <TokenContext.Provider value={{ token, setToken }}>
  //   <RouterProvider router={router} />
  // </TokenContext.Provider>
  <CookiesProvider>
    <RouterProvider router={router} />
  </CookiesProvider>  
  )
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router />
  </StrictMode>,
)
