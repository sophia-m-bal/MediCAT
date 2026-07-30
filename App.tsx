import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import GlobalPulse from './pages/GlobalPulse';
import CultureSociety from './pages/CultureSociety';
import HumanCompass from './pages/HumanCompass';
import StatsModal from './components/StatsModal';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="global-pulse" element={<GlobalPulse />} />
          <Route path="culture" element={<CultureSociety />} />
          <Route path="compass" element={<HumanCompass />} />
          <Route path="stats" element={<StatsModal />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

