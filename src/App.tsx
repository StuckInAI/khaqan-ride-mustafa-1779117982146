import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home';
import Layout from '@/components/layout/Layout';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="ride" element={<Home />} />
          <Route path="drive" element={<Home />} />
          <Route path="safety" element={<Home />} />
          <Route path="about" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
