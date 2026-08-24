import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Geral from './Geral';
import Chat from './Chat';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/geral" element={<Geral />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
    </BrowserRouter>
  );
}

