import Home from './pages/Home';
import { StatsProvider } from './context/StatsContext';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css';

export default function App() {
  return (
    <ErrorBoundary>
      <StatsProvider>
        <Home />
      </StatsProvider>
    </ErrorBoundary>
  );
}
