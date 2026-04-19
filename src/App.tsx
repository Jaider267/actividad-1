import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Index from './pages/Index';
import Game from './pages/Game';
import Map from './pages/Map';
import Navbar from './components/Navbar';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="app-shell min-h-screen text-slate-950 dark:text-slate-100">
          <Navbar />
          <main className="min-h-[calc(100vh-5.5rem)] flex items-center justify-center px-4 pb-12">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/game" element={<Game />} />
              <Route path="/map" element={<Map />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
