import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/ThemeContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import DatasetAnalysis from "./pages/DatasetAnalysis";
import ModelPerformance from "./pages/ModelPerformance";
import Prediction from "./pages/Prediction";
import FeatureImportance from "./pages/FeatureImportance";
import BuildingVisualization from "./pages/BuildingVisualization";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dataset-analysis" element={<DatasetAnalysis />} />
            <Route path="/model-performance" element={<ModelPerformance />} />
            <Route path="/prediction" element={<Prediction />} />
            <Route path="/feature-importance" element={<FeatureImportance />} />
            <Route path="/building-visualization" element={<BuildingVisualization />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
}
