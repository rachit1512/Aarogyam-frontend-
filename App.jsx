import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import HealthLogs from './pages/HealthLogs';
import Medication from './pages/Medication';
import FamilyCoordination from './pages/FamilyCoordination';
import AIAssistant from './pages/AIAssistant';
import SafetyAlerts from './pages/SafetyAlerts';
import Communication from './pages/Communication';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="health-logs" element={<HealthLogs />} />
          <Route path="medication" element={<Medication />} />
          <Route path="family" element={<FamilyCoordination />} />
          <Route path="ai-assistant" element={<AIAssistant />} />
          <Route path="safety" element={<SafetyAlerts />} />
          <Route path="communication" element={<Communication />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;