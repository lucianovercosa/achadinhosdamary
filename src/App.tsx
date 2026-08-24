import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Geral from './Geral';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/geral" element={<Geral />} />
      </Routes>
    </BrowserRouter>
  );
}

