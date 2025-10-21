import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Step1PersonalData } from './pages/Step1PersonalData';
import { Step2WorkAddress } from './pages/Step2WorkAddress';
import { Step3LoanParams } from './pages/Step3LoanParams';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/step-1" replace />} />

        <Route path="/step-1" element={<Step1PersonalData />} />
        <Route path="/step-2" element={<Step2WorkAddress />} />
        <Route path="/step-3" element={<Step3LoanParams />} />

        <Route path="*" element={<Navigate to="/step-1" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
