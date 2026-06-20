import { FishingRecord, SpotInfo, FishingPlan } from './types';

const RECORDS_KEY = 'fishing-log-records';
const SPOTS_KEY = 'fishing-log-spots';
const PLANS_KEY = 'fishing-log-plans';

export function loadRecords(): FishingRecord[] {
  try {
    const raw = localStorage.getItem(RECORDS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveRecords(records: FishingRecord[]) {
  localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
}

export function loadSpots(): SpotInfo[] {
  try {
    const raw = localStorage.getItem(SPOTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveSpots(spots: SpotInfo[]) {
  localStorage.setItem(SPOTS_KEY, JSON.stringify(spots));
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 周${weekdays[d.getDay()]}`;
}

export function formatWeight(grams: number): string {
  if (grams >= 1000) {
    return (grams / 1000).toFixed(1) + 'kg';
  }
  return grams + 'g';
}

export function getMonthLabel(year: number, month: number): string {
  return `${year}年${month}月`;
}

export function getFishEmoji(species: string): string {
  const emojis: Record<string, string> = {
    '鲫鱼': '🐟', '鲤鱼': '🐠', '草鱼': '🐟', '鲢鱼': '🐟',
    '鳙鱼': '🐟', '鲈鱼': '🐟', '黑鱼': '🐍', '鲶鱼': '🐟',
    '翘嘴': '🐟', '鳊鱼': '🐟', '黄颡鱼': '🐟', '罗非鱼': '🐟',
  };
  return emojis[species] || '🐟';
}

// ===== Plans =====
export function loadPlans(): FishingPlan[] {
  try {
    const raw = localStorage.getItem(PLANS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function savePlans(plans: FishingPlan[]) {
  localStorage.setItem(PLANS_KEY, JSON.stringify(plans));
}

export function addPlan(plan: FishingPlan): FishingPlan[] {
  const plans = loadPlans();
  plans.unshift(plan);
  savePlans(plans);
  return plans;
}

export function updatePlan(id: string, updates: Partial<FishingPlan>): FishingPlan[] {
  const plans = loadPlans();
  const idx = plans.findIndex(p => p.id === id);
  if (idx !== -1) {
    plans[idx] = { ...plans[idx], ...updates };
    savePlans(plans);
  }
  return plans;
}

export function deletePlan(id: string): FishingPlan[] {
  const plans = loadPlans().filter(p => p.id !== id);
  savePlans(plans);
  return plans;
}
