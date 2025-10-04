import { Routes, Route, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import AppLayout from "../components/layout/AppLayout";
import Countries from "../components/features/countries/Countries";
import Districts from "../components/features/districts/Districts";
import Municipalities from "../components/features/municipalities/Municipalities";
import ErrorPage from "../components/ErrorPage/ErrorPage";
import { setNavigator } from "../services/apiClient";

export default function AppContent() {
  const navigate = useNavigate();

  useEffect(() => {
    setNavigator(navigate);
  }, [navigate]);

  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route path="/countries" element={<Countries />} />
        <Route path="/districts" element={<Districts />} />
        <Route path="/muncipalities" element={<Municipalities />} />
        <Route path="/error" element={<ErrorPage />} />
      </Route>
    </Routes>
  );
}
