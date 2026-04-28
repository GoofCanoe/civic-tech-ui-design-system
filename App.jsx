import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";

import Landing from "./pages/Landing";
import PolicyAnalysis from "./pages/PolicyAnalysis";
import CitizenFeedback from "./pages/CitizenFeedback";
import TrendAndMapping from "./pages/Trend&Mapping";
import GovernanceLegal from "./pages/Governance&Legal";
import FinancialModelAndBusinessCase from "./pages/FinancialModel&BusinessCase";
import MeasurementAndEvaluation from "./pages/Measurement&Evaluation";
import TechnicalManagement from "./pages/TechnicalManagement";
import InternalCitizenFeedbackMgmt from "./pages/InternalCitizenFeedbackMgmt";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/policy-analysis" element={<PolicyAnalysis />} />
            <Route path="/citizen-feedback" element={<CitizenFeedback />} />
            <Route path="/trend-mapping" element={<TrendAndMapping />} />
            <Route path="/governance-legal" element={<GovernanceLegal />} />
            <Route path="/financial-model" element={<FinancialModelAndBusinessCase />} />
            <Route path="/measurement-evaluation" element={<MeasurementAndEvaluation />} />
            <Route path="/technical-management" element={<TechnicalManagement />} />
            <Route path="/internal-citizen-feedback-management" element={<InternalCitizenFeedbackMgmt />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
