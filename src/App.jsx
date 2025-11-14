import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Layout from './components/Layout';

// Páginas adicionales (placeholder)
const Reportes = () => (
  <Layout>
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-800">Reportes</h1>
      <p className="text-gray-600">Sección de reportes en desarrollo...</p>
    </div>
  </Layout>
);

const Estadisticas = () => (
  <Layout>
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-800">Estadísticas</h1>
      <p className="text-gray-600">Sección de estadísticas en desarrollo...</p>
    </div>
  </Layout>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/reportes" element={<Reportes />} />
        <Route path="/estadisticas" element={<Estadisticas />} />
      </Routes>
    </Router>
  );
}

export default App;

