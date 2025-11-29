import { Route, Routes } from "react-router-dom";

import LoginPage from "@/pages/login";
import ProfilePage from "@/pages/profile";
import CentersPage from "@/pages/centers";
import DashboardPage from "@/pages/dashboard";
import GrippePage from "@/pages/grippe";
import AlertesPage from "@/pages/alertes";
import ChatbotPage from "@/pages/chatbot";
import FamillePage from "@/pages/famille";
import GamificationPage from "@/pages/gamification";

function App() {
  return (
    <Routes>
      <Route element={<LoginPage />} path="/" />
      <Route element={<ProfilePage />} path="/profile" />
      <Route element={<CentersPage />} path="/centers" />
      <Route element={<DashboardPage />} path="/dashboard" />
      <Route element={<GrippePage />} path="/grippe" />
      <Route element={<AlertesPage />} path="/alertes" />
      <Route element={<ChatbotPage />} path="/chatbot" />
      <Route element={<FamillePage />} path="/famille" />
      <Route element={<GamificationPage />} path="/gamification" />
    </Routes>
  );
}

export default App;
