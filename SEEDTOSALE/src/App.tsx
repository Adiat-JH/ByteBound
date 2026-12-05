import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import {
  LandingPage,
  FarmerPlaceholderPage,
  BankPlaceholderPage,
  BuyerPlaceholderPage,
} from './pages';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/farmer" element={<FarmerPlaceholderPage />} />
        <Route path="/bank" element={<BankPlaceholderPage />} />
        <Route path="/buyer" element={<BuyerPlaceholderPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;