import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';
import ProblemList from '@/pages/ProblemList';
import CodeEditorPage from '@/pages/CodeEditorPage';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<ProblemList />} />
        <Route path="/problem/:id" element={<CodeEditorPage />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;