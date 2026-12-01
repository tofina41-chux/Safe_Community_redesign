import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/Home.jsx';

// Only the placeholder home route exists for now. Public pages and the admin
// area are added in later phases.
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}
