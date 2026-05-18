import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home';
import Ride from '@/pages/Ride';
import Drive from '@/pages/Drive';
import Safety from '@/pages/Safety';
import About from '@/pages/About';
import Layout from '@/components/layout/Layout';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="ride" element={<Ride />} />
          <Route path="drive" element={<Drive />} />
          <Route path="safety" element={<Safety />} />
          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
