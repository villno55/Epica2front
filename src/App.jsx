import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './routes/Home';
import Grupos from './routes/Grupos';
import AsignarLider from './routes/AsignarLider';

export default function App() {
  return (
    <div>
      <nav style={{ display: 'flex', gap: '20px', padding: '10px', background: '#f2f2f2' }}>
        <Link to="/">Home</Link>
        <Link to="/grupos">Grupos</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/grupos" element={<Grupos />} />
        <Route path="/grupos/:id/asignar-lider" element={<AsignarLider />} />
      </Routes>
    </div>
  );
}
