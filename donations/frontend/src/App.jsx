import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Donations from "./pages/Donations";
import Marketplace from "./pages/Marketplace";
import Rewards from "./pages/Rewards";
import MapView from "./pages/MapView";


export default function Navbar() {
  return (
    <nav className="flex gap-4 p-4 bg-green-600 text-white">
      <Link to="/">Dashboard</Link>
      <Link to="/donations">Donations</Link>
      <Link to="/marketplace">Marketplace</Link>
      <Link to="/rewards">Rewards</Link>
      <Link to="/map">Map</Link>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/donations" element={<Donations />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/map" element={<MapView />} />
      </Routes>
    </Router>
  );
}

