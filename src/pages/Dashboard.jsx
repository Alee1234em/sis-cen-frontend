import Layout from '../components/Layout';
import DashboardCard from '../components/DashboardCard';
import ChartWidget from '../components/ChartWidget';

// Datos simulados (mockData)
const mockData = {
  estadisticas: {
    totalCensados: 1250000,
    hombres: 625000,
    mujeres: 625000,
  },
  datosPorDepartamento: [
    { name: 'La Paz', censados: 250000 },
    { name: 'Santa Cruz', censados: 280000 },
    { name: 'Cochabamba', censados: 180000 },
    { name: 'Oruro', censados: 95000 },
    { name: 'Potosi', censados: 85000 },
    { name: 'Tarija', censados: 75000 },
    { name: 'Chuquisaca', censados: 65000 },
    { name: 'Beni', censados: 55000 },
    { name: 'Pando', censados: 25000 },
  ],
};

const Dashboard = () => {
  const { estadisticas, datosPorDepartamento } = mockData;

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard Censal</h1>
          <p className="text-gray-600">Visualización de datos censales en tiempo real</p>
        </div>

        {/* Tarjetas de estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DashboardCard
            title="Total Censados"
            value={estadisticas.totalCensados}
            icon="👥"
            color="blue"
          />
          <DashboardCard
            title="Hombres"
            value={estadisticas.hombres}
            icon="👨"
            color="green"
          />
          <DashboardCard
            title="Mujeres"
            value={estadisticas.mujeres}
            icon="👩"
            color="purple"
          />
        </div>

        {/* Gráfica de barras por departamento */}
        <ChartWidget
          data={datosPorDepartamento}
          title="Censados por Departamento"
        />
      </div>
    </Layout>
  );
};

export default Dashboard;

