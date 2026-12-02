import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { PledgesProvider } from "./context/PledgesContext";
import RequireAuth from "./components/RequireAuth";
import AdminLayout from "./components/AdminLayout";
import MobileBlock from "./components/MobileBlock";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import PledgesPage from "./pages/PledgesPage";

function App() {
  return (
    <AuthProvider>
      <PledgesProvider>
        <MobileBlock />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/"
              element={
                <RequireAuth>
                  <AdminLayout />
                </RequireAuth>
              }
            >
              <Route index element={<DashboardPage />} />
              <Route path="pledges" element={<PledgesPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </PledgesProvider>
    </AuthProvider>
  );
}

export default App;
