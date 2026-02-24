import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Landing } from '@/pages/Landing';
import { Search } from '@/pages/Search';
import { DachaDetails } from '@/pages/DachaDetails';
import { Booking } from '@/pages/Booking';
import { Dashboard } from '@/pages/Dashboard';
import { HostDashboard } from '@/pages/HostDashboard';
import { PromotionsPage } from '@/pages/Promotions';
import { News } from '@/pages/News';
import { Favorites } from '@/pages/Favorites';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Landing />} />
        <Route path="/search" element={<Search />} />
        <Route path="/dacha/:id" element={<DachaDetails />} />
        <Route path="/booking/:id" element={<Booking />} />
        
        {/* User Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/bookings" element={<Dashboard />} />
        <Route path="/favorites" element={<Favorites />} />
        
        {/* Host Dashboard */}
        <Route path="/host" element={<HostDashboard />} />
        
        {/* Promotions */}
        <Route path="/promotions" element={<PromotionsPage />} />
        {/* Yangiliklar */}
        <Route path="/news" element={<News />} />

        {/* Fallback */}
        <Route path="*" element={<Landing />} />
      </Routes>
    </Router>
  );
}

export default App;
