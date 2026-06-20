export interface FishingRecord {
  id: string;
  date: string;          // YYYY-MM-DD
  time: string;          // HH:mm
  location: string;      // 钓点名称
  weather: string;       // 天气
  fishSpecies: string;   // 鱼种
  weight: number;        // 克
  bait: string;          // 饵料
  notes: string;         // 备注
  photoIndex: number;    // 1-5 对应不同颜色占位图
  favorite: boolean;
}

export interface SpotInfo {
  name: string;
  visitCount: number;
  favorite: boolean;
}

export type TabType = 'timeline' | 'plan' | 'stats' | 'map';

export interface FishingPlan {
  id: string;
  targetDate: string;      // YYYY-MM-DD
  targetTime: string;      // HH:mm
  targetLocation: string;  // 目标钓点
  targetSpecies: string;  // 目标鱼种
  expectedDuration: string; // 预计时长（小时）
  notes: string;          // 备注
  completed: boolean;     // 是否已完成
  completedRecordId?: string; // 完成后对应的记录ID
  createdAt: string;        // 创建时间
}

export const WEATHER_OPTIONS = ['晴天', '多云', '阴天', '小雨', '大雨', '阵雨', '雾', '下雪'];
export const BAIT_OPTIONS = ['蚯蚓', '商品饵', '玉米', '红虫', '面团', '拉饵', '搓饵', '虾', '活饵', '其他'];
export const FISH_EMOJIS: Record<string, string> = {
  '鲫鱼': '🐟', '鲤鱼': '🐠', '草鱼': '🐟', '鲢鱼': '🐟',
  '鳙鱼': '🐟', '鲈鱼': '🐟', '黑鱼': '🐍', '鲶鱼': '🐟',
  '翘嘴': '🐟', '鳊鱼': '🐟', '黄颡鱼': '🐟', '罗非鱼': '🐟',
  'default': '🐟',
};
export const WEATHER_EMOJIS: Record<string, string> = {
  '晴天': '☀️', '多云': '⛅', '阴天': '☁️', '小雨': '🌧️',
  '大雨': '⛈️', '阵雨': '🌦️', '雾': '🌫️', '下雪': '❄️',
};
