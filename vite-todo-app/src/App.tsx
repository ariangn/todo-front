import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { AppRoutes } from "./routing";
import { startTokenValidation, stopTokenValidation } from "./features/auth/repository/auth-repo";
import './App.css'

function App() {
  useEffect(() => {
    // start token validation when app loads
    startTokenValidation();
    
    // cleanup on unmount
    return () => {
      stopTokenValidation();
    };
  }, []);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
