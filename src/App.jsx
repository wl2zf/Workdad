import { useState } from 'react';
import BottomNav from './components/BottomNav.jsx';
import Dashboard from './pages/Dashboard.jsx';
import SavedTanks from './pages/SavedTanks.jsx';
import TankDetail from './pages/TankDetail.jsx';
import Calculator from './pages/Calculator.jsx';
import DensityCalc from './pages/DensityCalc.jsx';
import UnitConverter from './pages/UnitConverter.jsx';
import History from './pages/History.jsx';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [selectedTankId, setSelectedTankId] = useState(null);
  const [editingTank, setEditingTank] = useState(null);

  const navigate = (p) => {
    setSelectedTankId(null);
    setEditingTank(null);
    setPage(p);
  };

  const handleSelectTank = (id) => {
    setSelectedTankId(id);
    setPage('tank_detail');
  };

  const handleEditTank = (tank) => {
    setEditingTank(tank);
    setPage('tanks');
  };

  const renderPage = () => {
    if (page === 'tank_detail' && selectedTankId) {
      return (
        <TankDetail
          tankId={selectedTankId}
          onBack={() => navigate('dashboard')}
          onEditTank={handleEditTank}
        />
      );
    }
    switch (page) {
      case 'dashboard':
        return <Dashboard onNavigate={navigate} onSelectTank={handleSelectTank} />;
      case 'tanks':
        return (
          <SavedTanks
            onSelectTank={handleSelectTank}
            editTank={editingTank}
            clearEditTank={() => setEditingTank(null)}
          />
        );
      case 'calculator':
        return <Calculator />;
      case 'density':
        return <DensityCalc />;
      case 'converter':
        return <UnitConverter />;
      case 'history':
        return <History />;
      default:
        return <Dashboard onNavigate={navigate} onSelectTank={handleSelectTank} />;
    }
  };

  const navPage = page === 'tank_detail' ? 'dashboard' : page;

  return (
    <div style={{ height: '100dvh', display: 'flex', flexDirection: 'column', backgroundColor: '#0f172a' }}>
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        {renderPage()}
      </div>
      <BottomNav active={navPage} onNavigate={navigate} />
    </div>
  );
}
