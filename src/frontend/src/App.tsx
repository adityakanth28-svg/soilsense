import Layout from "@/components/Layout";
import DecisionToolPage from "@/pages/DecisionToolPage";
import ExplorerPage from "@/pages/ExplorerPage";
import HomePage from "@/pages/HomePage";
import CropTolerancePage from "@/pages/education/CropTolerancePage";
import ManagementPage from "@/pages/education/ManagementPage";
import MoisturePage from "@/pages/education/MoisturePage";
import SalinityPage from "@/pages/education/SalinityPage";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/education"
            element={<Navigate to="/education/salinity" replace />}
          />
          <Route path="/education/salinity" element={<SalinityPage />} />
          <Route path="/education/moisture" element={<MoisturePage />} />
          <Route
            path="/education/crop-tolerance"
            element={<CropTolerancePage />}
          />
          <Route path="/education/management" element={<ManagementPage />} />
          <Route path="/explorer" element={<ExplorerPage />} />
          <Route path="/decision-tool" element={<DecisionToolPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
