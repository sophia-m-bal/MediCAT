import Home from './pages/Home';
import { StatsProvider } from './context/StatsContext';
import './index.css';

export default function App() {
  return (
    <StatsProvider>
      <Home />
    </StatsProvider>
  );
}