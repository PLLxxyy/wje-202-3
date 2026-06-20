import { FishingPlan } from './types';
import { formatDate, getFishEmoji } from './storage';

interface Props {
  plans: FishingPlan[];
  onSelect: (plan: FishingPlan) => void;
  onAdd: () => void;
}

export default function PlanPage({ plans, onSelect, onAdd }: Props) {
  const pendingPlans = plans.filter(p => !p.completed).sort((a, b) =>
    (a.targetDate + a.targetTime).localeCompare(b.targetDate + b.targetTime)
  );

  const completedPlans = plans.filter(p => p.completed).sort((a, b) =>
    (b.targetDate + b.targetTime).localeCompare(a.targetDate + a.targetTime)
  );

  if (plans.length === 0) {
    return (
      <div className="empty-state">
        <div className="icon">📋</div>
        <p>还没有出钓计划</p>
        <p style={{ fontSize: 13, marginTop: 8 }}>点击右下角的 + 按钮创建计划</p>
      </div>
    );
  }

  const renderPlanCard = (plan: FishingPlan) => (
    <div
      key={plan.id}
      className={`plan-card ${plan.completed ? 'completed' : 'pending'}`}
      onClick={() => onSelect(plan)}
    >
      <div className="plan-card-header">
        <div className="plan-card-title">
          {getFishEmoji(plan.targetSpecies)} {plan.targetSpecies}
        </div>
        <span className={`plan-status plan-status-${plan.completed ? 'done' : 'pending'}`}>
          {plan.completed ? '已完成' : '待执行'}
        </span>
      </div>
      <div className="plan-card-info">
        <span>📍 {plan.targetLocation}</span>
      </div>
      <div className="plan-card-info">
        <span>📅 {formatDate(plan.targetDate)}</span>
        <span>🕐 {plan.targetTime}</span>
      </div>
      <div className="plan-card-info">
        <span>⏱️ 约 {plan.expectedDuration} 小时</span>
      </div>
      {plan.notes && (
        <div className="plan-card-notes">
          {plan.notes.length > 30 ? plan.notes.slice(0, 30) + '...' : plan.notes}
        </div>
      )}
    </div>
  );

  return (
    <div className="plan-page">
      {pendingPlans.length > 0 && (
        <div className="plan-section">
          <div className="plan-section-header">
            <span className="plan-section-title">📌 待执行</span>
            <span className="plan-section-count">{pendingPlans.length} 个计划</span>
          </div>
          <div className="plan-list">
            {pendingPlans.map(renderPlanCard)}
          </div>
        </div>
      )}

      {completedPlans.length > 0 && (
        <div className="plan-section">
          <div className="plan-section-header">
            <span className="plan-section-title">✅ 已完成</span>
            <span className="plan-section-count">{completedPlans.length} 个计划</span>
          </div>
          <div className="plan-list">
            {completedPlans.map(renderPlanCard)}
          </div>
        </div>
      )}
    </div>
  );
}
