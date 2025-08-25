import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import { isAuthenticated, startTokenValidation, stopTokenValidation } from "./utils/auth";
import './App.css'

function PrivateRoute({ children }: { children: React.ReactElement }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}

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
      <Routes>
        {/* root: auto-redirect based on auth */}
        <Route
          path="/"
          element={
            isAuthenticated() ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* protected */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
