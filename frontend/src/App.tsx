import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingThemeToggle } from './components/common/FloatingThemeToggle';
import { HomePage } from './pages/HomePage';
import { ScannerPage } from './pages/ScannerPage';
import { LibraryPage } from './pages/LibraryPage';
import { FieldAssessmentPage } from './pages/FieldAssessmentPage';
import { HistoryPage } from './pages/HistoryPage';
import { ModelEvaluationPage } from './pages/ModelEvaluationPage';
import { preloadModel, isModelReady } from './services/modelInference';

export function App() {
  const [useBackendApi, setUseBackendApi] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    preloadModel().then((ok) => {
      setReady(ok);
    });
  }, []);

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-[#f8faf9] dark:bg-[#080f0a] text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
        <Navbar
          useBackendApi={useBackendApi}
          setUseBackendApi={setUseBackendApi}
          isModelReady={ready}
        />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/scan"
              element={
                <ScannerPage
                  useBackendApi={useBackendApi}
                  setUseBackendApi={setUseBackendApi}
                />
              }
            />
            <Route path="/library" element={<LibraryPage />} />
            <Route path="/field-assessment" element={<FieldAssessmentPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/evaluation" element={<ModelEvaluationPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
        <FloatingThemeToggle />
      </div>
    </Router>
  );
}

export default App;
