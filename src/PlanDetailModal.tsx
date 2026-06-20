import { FishingPlan } from './types';
import { formatDate, getFishEmoji } from './storage';

interface Props {
  plan: FishingPlan;
  onClose: () => void;
  onDelete: (id: string) => void;
  onConvertToRecord: (plan: FishingPlan) => void;
  onMarkCompleted?: (id: string) => void;
}

export default function PlanDetailModal({ plan, onClose, onDelete, onConvertToRecord }: Props) {
  const handleDelete = () => {
    if (confirm('确定要删除这个出钓计划吗？')) {
      onDelete(plan.id);
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{plan.completed ? '已完成计划' : '出钓计划详情'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className={`plan-detail-header ${plan.completed ? 'completed' : ''}`}>
            <div className="plan-detail-icon">
              {plan.completed ? '✅' : '📋'}
            </div>
            <div className="plan-detail-title">
              {getFishEmoji(plan.targetSpecies)} {plan.targetSpecies}
            </div>
            <div className="plan-detail-subtitle">
              📍 {plan.targetLocation}
            </div>
          </div>

          <div className="detail-row">
            <span className="detail-label">出钓日期</span>
            <span className="detail-value">{formatDate(plan.targetDate)}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">出发时间</span>
            <span className="detail-value">🕐 {plan.targetTime}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">预计时长</span>
            <span className="detail-value">⏱️ {plan.expectedDuration} 小时</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">目标鱼种</span>
            <span className="detail-value">{getFishEmoji(plan.targetSpecies)} {plan.targetSpecies}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">状态</span>
            <span className={`detail-value plan-status-${plan.completed ? 'done' : 'pending'}`}>
              {plan.completed ? '已完成' : '待执行'}
            </span>
          </div>

          {plan.notes && (
            <div style={{ marginTop: 16 }}>
              <div className="form-label">计划备注</div>
              <div className="plan-notes">{plan.notes}</div>
            </div>
          )}

          <div className="detail-actions">
            {!plan.completed && (
              <button
                className="btn btn-primary"
                onClick={() => onConvertToRecord(plan)}
              >
                🎣 转为正式记录
              </button>
            )}
            <button className="btn btn-danger" onClick={handleDelete}>
              删除计划
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
