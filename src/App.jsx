import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import PreAuth from "./pages/PreAuth";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardLayout from "./dashboard/DashboardLayout";
import Home from "./dashboard/Home";
import Certifications from "./dashboard/Certifications";
import Analytics from "./dashboard/Analytics";
import Manage from "./dashboard/Manage";

function Protected({ children }) {
  const auth = useAuth();

  console.log("Protected check user:", auth?.user);

  if (!auth?.user) {
    return <Navigate to="/" />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PreAuth />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <Protected>
              <DashboardLayout />
            </Protected>
          }
        >
          <Route index element={<Home />} />
          <Route path="certifications" element={<Certifications />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="manage" element={<Manage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;