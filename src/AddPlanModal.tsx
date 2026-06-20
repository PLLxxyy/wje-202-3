import { useState } from 'react';
import { FishingPlan } from './types';
import { generateId } from './storage';

interface Props {
  onAdd: (plan: FishingPlan) => void;
  onClose: () => void;
  existingLocations: string[];
}

export default function AddPlanModal({ onAdd, onClose, existingLocations }: Props) {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;

  const [targetDate, setTargetDate] = useState(tomorrowStr);
  const [targetTime, setTargetTime] = useState('06:00');
  const [targetLocation, setTargetLocation] = useState('');
  const [customLocation, setCustomLocation] = useState('');
  const [targetSpecies, setTargetSpecies] = useState('鲫鱼');
  const [customSpecies, setCustomSpecies] = useState('');
  const [expectedDuration, setExpectedDuration] = useState('4');
  const [notes, setNotes] = useState('');

  const allLocations = [...new Set([...existingLocations, customLocation].filter(Boolean))];

  const handleSubmit = () => {
    const finalLocation = customLocation || targetLocation || '未知钓点';
    const finalSpecies = customSpecies || targetSpecies;

    const now = new Date();
    const plan: FishingPlan = {
      id: generateId(),
      targetDate,
      targetTime,
      targetLocation: finalLocation,
      targetSpecies: finalSpecies,
      expectedDuration,
      notes,
      completed: false,
      createdAt: now.toISOString(),
    };

    onAdd(plan);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>新建出钓计划</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">出钓日期</label>
              <input
                type="date"
                className="form-input"
                value={targetDate}
                onChange={e => setTargetDate(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">出发时间</label>
              <input
                type="time"
                className="form-input"
                value={targetTime}
                onChange={e => setTargetTime(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">目标钓点</label>
            {allLocations.length > 0 && (
              <div className="spot-chips">
                {allLocations.map(loc => (
                  <button
                    key={loc}
                    className={`spot-chip ${targetLocation === loc ? 'selected' : ''}`}
                    onClick={() => { setTargetLocation(loc); setCustomLocation(''); }}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            )}
            <input
              type="text"
              className="form-input"
              placeholder="输入新钓点名称"
              value={customLocation}
              onChange={e => { setCustomLocation(e.target.value); setTargetLocation(''); }}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">目标鱼种</label>
              <select
                className="form-select"
                value={targetSpecies}
                onChange={e => setTargetSpecies(e.target.value)}
              >
                {['鲫鱼', '鲤鱼', '草鱼', '鲢鱼', '鳙鱼', '鲈鱼', '黑鱼', '鲶鱼', '翘嘴', '鳊鱼', '黄颡鱼', '罗非鱼'].map(f => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">自定义鱼种</label>
              <input
                type="text"
                className="form-input"
                placeholder="可选"
                value={customSpecies}
                onChange={e => setCustomSpecies(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">预计时长（小时）</label>
            <input
              type="number"
              className="form-input"
              placeholder="4"
              min="0.5"
              step="0.5"
              value={expectedDuration}
              onChange={e => setExpectedDuration(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">计划备注</label>
            <textarea
              className="form-textarea"
              placeholder="准备带什么装备、有什么特别注意事项..."
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />
          </div>

          <button className="btn btn-primary" onClick={handleSubmit}>
            创建计划
          </button>
        </div>
      </div>
    </div>
  );
}
