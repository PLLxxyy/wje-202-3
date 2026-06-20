import { useState, useCallback } from 'react';
import { TabType, FishingRecord, FishingPlan } from './types';
import {
  loadRecords, saveRecords, loadSpots, saveSpots,
  loadPlans, savePlans, generateId
} from './storage';
import TimelinePage from './TimelinePage';
import PlanPage from './PlanPage';
import StatsPage from './StatsPage';
import MapPage from './MapPage';
import AddRecordModal from './AddRecordModal';
import AddPlanModal from './AddPlanModal';
import DetailModal from './DetailModal';
import PlanDetailModal from './PlanDetailModal';

export default function App() {
  const [tab, setTab] = useState<TabType>('timeline');
  const [records, setRecords] = useState<FishingRecord[]>(() => loadRecords());
  const [plans, setPlans] = useState<FishingPlan[]>(() => loadPlans());
  const [showAddRecord, setShowAddRecord] = useState(false);
  const [showAddPlan, setShowAddPlan] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<FishingRecord | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<FishingPlan | null>(null);
  const [planForConvert, setPlanForConvert] = useState<FishingPlan | null>(null);

  const handleAddRecord = useCallback((record: FishingRecord) => {
    setRecords(prev => {
      const next = [record, ...prev];
      saveRecords(next);
      const spots = loadSpots();
      const existing = spots.find(s => s.name === record.location);
      if (existing) {
        existing.visitCount++;
      } else {
        spots.push({ name: record.location, visitCount: 1, favorite: false });
      }
      saveSpots(spots);
      return next;
    });

    if (planForConvert) {
      setPlans(prev => {
        const next = prev.map(p =>
          p.id === planForConvert.id
            ? { ...p, completed: true, completedRecordId: record.id }
            : p
        );
        savePlans(next);
        return next;
      });
      setPlanForConvert(null);
    }

    setShowAddRecord(false);
  }, [planForConvert]);

  const handleDeleteRecord = useCallback((id: string) => {
    setRecords(prev => {
      const next = prev.filter(r => r.id !== id);
      saveRecords(next);
      return next;
    });
    setSelectedRecord(null);
  }, []);

  const handleToggleFavorite = useCallback((id: string) => {
    setRecords(prev => {
      const next = prev.map(r =>
        r.id === id ? { ...r, favorite: !r.favorite } : r
      );
      saveRecords(next);
      return next;
    });
  }, []);

  const handleAddPlan = useCallback((plan: FishingPlan) => {
    setPlans(prev => {
      const next = [plan, ...prev];
      savePlans(next);
      return next;
    });
    setShowAddPlan(false);
  }, []);

  const handleDeletePlan = useCallback((id: string) => {
    setPlans(prev => {
      const next = prev.filter(p => p.id !== id);
      savePlans(next);
      return next;
    });
    setSelectedPlan(null);
  }, []);

  const handleConvertPlanToRecord = useCallback((plan: FishingPlan) => {
    setSelectedPlan(null);
    setPlanForConvert(plan);
    setShowAddRecord(true);
  }, []);

  const handleFabClick = () => {
    if (tab === 'plan') {
      setShowAddPlan(true);
    } else {
      setShowAddRecord(true);
    }
  };

  const handleCloseAddRecord = () => {
    setShowAddRecord(false);
    setPlanForConvert(null);
  };

  const existingLocations = [...new Set(records.map(r => r.location))];

  return (
    <>
      <div className="app-header">
        <h1>垂钓日志</h1>
      </div>

      <div className="content">
        {tab === 'timeline' && (
          <TimelinePage
            records={records}
            onSelect={setSelectedRecord}
          />
        )}
        {tab === 'plan' && (
          <PlanPage
            plans={plans}
            onSelect={setSelectedPlan}
            onAdd={() => setShowAddPlan(true)}
          />
        )}
        {tab === 'stats' && (
          <StatsPage records={records} />
        )}
        {tab === 'map' && (
          <MapPage
            records={records}
            onSelectSpot={(spotName) => {
              const rec = records.find(r => r.location === spotName);
              if (rec) setSelectedRecord(rec);
            }}
          />
        )}
      </div>

      <button className="fab" onClick={handleFabClick} title={tab === 'plan' ? '新建计划' : '新增记录'}>
        +
      </button>

      <nav className="tab-bar">
        <button
          className={`tab-item ${tab === 'timeline' ? 'active' : ''}`}
          onClick={() => setTab('timeline')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v20M2 12h20" strokeLinecap="round"/>
            <circle cx="12" cy="6" r="2" fill="currentColor"/>
            <circle cx="6" cy="12" r="2" fill="currentColor"/>
            <circle cx="18" cy="12" r="2" fill="currentColor"/>
            <circle cx="12" cy="18" r="2" fill="currentColor"/>
          </svg>
          <span>时间线</span>
        </button>
        <button
          className={`tab-item ${tab === 'plan' ? 'active' : ''}`}
          onClick={() => setTab('plan')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
            <circle cx="9" cy="15" r="1.5" fill="currentColor"/>
            <path d="M12 17l3 3 4-4"/>
          </svg>
          <span>计划</span>
        </button>
        <button
          className={`tab-item ${tab === 'stats' ? 'active' : ''}`}
          onClick={() => setTab('stats')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="12" width="4" height="9" rx="1"/>
            <rect x="10" y="6" width="4" height="15" rx="1"/>
            <rect x="17" y="2" width="4" height="19" rx="1"/>
          </svg>
          <span>统计</span>
        </button>
        <button
          className={`tab-item ${tab === 'map' ? 'active' : ''}`}
          onClick={() => setTab('map')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 2l-6 3v17l6-3 6 3 6-3V2l-6 3-6-3z"/>
            <path d="M9 2v17M15 5v17"/>
          </svg>
          <span>钓点</span>
        </button>
      </nav>

      {showAddRecord && (
        <AddRecordModal
          onAdd={handleAddRecord}
          onClose={handleCloseAddRecord}
          existingLocations={existingLocations}
          initialFromPlan={planForConvert || undefined}
        />
      )}

      {showAddPlan && (
        <AddPlanModal
          onAdd={handleAddPlan}
          onClose={() => setShowAddPlan(false)}
          existingLocations={existingLocations}
        />
      )}

      {selectedRecord && (
        <DetailModal
          record={selectedRecord}
          onClose={() => setSelectedRecord(null)}
          onDelete={handleDeleteRecord}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {selectedPlan && (
        <PlanDetailModal
          plan={selectedPlan}
          onClose={() => setSelectedPlan(null)}
          onDelete={handleDeletePlan}
          onConvertToRecord={handleConvertPlanToRecord}
        />
      )}
    </>
  );
}
