/* "Monthly costs" band chart — geometry copied from Figma (Version 2 › Band, 480 × 164).
   Each hatch line runs from (x, y) to (x + 7, y + h). Tone: 0 = on budget, 1 = over budget, 2 = forecast. */
export const BAND_W = 484;
export const BAND_H = 169;
export const BUDGET_Y = 56.2;

export const HATCH: [number, number, number, 0 | 1 | 2][] = [
  [15, 85.7, 45.4, 0], [20.5, 89.8, 45.8, 0], [26, 94.4, 45.5, 0], [31.5, 98.8, 44.9, 0], [37, 102.7, 44.1, 0], [42.5, 106, 42.9, 0],
  [48, 108.4, 41.1, 0], [53.5, 109.5, 38.3, 0], [59, 108.5, 35.4, 0], [64.5, 105.2, 33.4, 0], [70, 100.1, 32.3, 0], [75.5, 94.1, 31.8, 0],
  [81, 87.7, 32.2, 0], [86.5, 81.5, 33.5, 0], [92, 76.2, 35.5, 0], [97.5, 72.4, 37.1, 0], [103, 70, 38.1, 0], [108.5, 68.5, 38.8, 0],
  [114, 67.5, 39.3, 0], [119.5, 66.9, 39.3, 0], [125, 66.4, 39.1, 0], [130.5, 65.7, 38.5, 0], [136, 64.6, 37.9, 0], [141.5, 63, 37.5, 0],
  [147, 61.1, 37.3, 0], [152.5, 59, 37.2, 0], [158, 56.8, 37.2, 0], [163.5, 54.6, 37.3, 0], [169, 52.5, 37.4, 0], [174.5, 50.5, 37.7, 0],
  [180, 48.7, 38, 0], [185.5, 47.1, 38.3, 0], [191, 45.7, 38.4, 0], [196.5, 44.4, 38.4, 0], [202, 43.2, 38.2, 0], [207.5, 41.8, 38.1, 0],
  [213, 40.3, 37.8, 0], [218.5, 38.7, 37.2, 0], [224, 36.6, 36.6, 1], [229.5, 34, 36.3, 1], [235, 31.1, 36.4, 1], [240.5, 28.2, 36.6, 1],
  [246, 25.5, 37.2, 1], [251.5, 23.2, 38.1, 1], [257, 21.6, 39.2, 1], [262.5, 20.9, 40.1, 1], [268, 20.9, 40.8, 1], [273.5, 21.5, 41.4, 1],
  [279, 22.5, 41.9, 1], [284.5, 23.9, 42.2, 1], [290, 25.6, 42.5, 1], [295.5, 27.6, 42.5, 1], [301, 29.6, 43.5, 1], [306.5, 32.2, 44.8, 1],
  [312, 35.9, 45.3, 0], [317.5, 40, 45.3, 0], [323, 44.2, 44.5, 0], [328.5, 47.9, 43, 0], [334, 50.5, 40.9, 0], [339.5, 51.5, 38, 0],
  [345, 50.3, 34.7, 0], [350.5, 46.5, 32.4, 0], [356, 40.7, 31.2, 0], [361.5, 33.8, 31.2, 1], [367, 26.8, 32.3, 1], [372.5, 20.6, 34.4, 1],
  [378, 15.9, 37.7, 1], [383.5, 13.7, 41.2, 1], [389, 14.4, 43.8, 1], [394.5, 17.1, 45.6, 1], [400, 21.4, 46.3, 1], [405.5, 26.3, 46.2, 1],
  [411, 31.3, 45.3, 1], [416.5, 35.6, 43.4, 0], [422, 38.5, 41.3, 0], [427.5, 39.7, 39.8, 2], [433, 39.7, 39, 2], [438.5, 39, 38.5, 2],
  [444, 37.9, 38.1, 2], [449.5, 36.4, 37.9, 1], [455, 34.8, 37.8, 1],
];

export interface MonthPoint { label: string; long: string; cx: number; cy: number; spent: number; budget: number; inProgress?: boolean }
const BUDGET = 64000;
/* Dot centres from Figma; spend Jan–Nov sums to 695,800. December is in progress (already paid this month). */
export const MONTHS: MonthPoint[] = [
  { label: 'Jan', long: 'January 2026', cx: 15.05, cy: 85.65, spent: 61200, budget: BUDGET },
  { label: 'Feb', long: 'February 2026', cx: 55.95, cy: 149.35, spent: 58900, budget: BUDGET },
  { label: 'Mar', long: 'March 2026', cx: 96.85, cy: 72.75, spent: 63400, budget: BUDGET },
  { label: 'Apr', long: 'April 2026', cx: 137.75, cy: 104.15, spent: 62100, budget: BUDGET },
  { label: 'May', long: 'May 2026', cx: 178.65, cy: 49.05, spent: 63800, budget: BUDGET },
  { label: 'Jun', long: 'June 2026', cx: 219.55, cy: 78.35, spent: 62700, budget: BUDGET },
  { label: 'Jul', long: 'July 2026', cx: 260.45, cy: 21.05, spent: 66350, budget: BUDGET },
  { label: 'Aug', long: 'August 2026', cx: 301.35, cy: 69.65, spent: 64900, budget: BUDGET },
  { label: 'Sep', long: 'September 2026', cx: 342.25, cy: 51.25, spent: 63100, budget: BUDGET },
  { label: 'Oct', long: 'October 2026', cx: 383.2, cy: 53.8, spent: 65040, budget: BUDGET },
  { label: 'Nov', long: 'November 2026', cx: 424.05, cy: 39.15, spent: 64310, budget: BUDGET },
  { label: 'Dec', long: 'December 2026', cx: 465.05, cy: 71.85, spent: 18727, budget: BUDGET, inProgress: true },
];
export const DEFAULT_MONTH = 9; // October, as in the design
