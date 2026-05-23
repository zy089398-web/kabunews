const LIMIT_KEY = 'analysis_count';
const DATE_KEY  = 'analysis_date';
const MAX_COUNT = 3;

export function getAnalysisCount(): number {
  if (typeof window === 'undefined') return 0;
  const today     = new Date().toDateString();
  const savedDate = localStorage.getItem(DATE_KEY);
  if (savedDate !== today) {
    localStorage.setItem(DATE_KEY,  today);
    localStorage.setItem(LIMIT_KEY, '0');
    return 0;
  }
  return parseInt(localStorage.getItem(LIMIT_KEY) || '0', 10);
}

export function incrementAnalysisCount(): void {
  if (typeof window === 'undefined') return;
  const count = getAnalysisCount();
  localStorage.setItem(LIMIT_KEY, String(count + 1));
}

export function canAnalyze(): boolean {
  return getAnalysisCount() < MAX_COUNT;
}

export function getRemainingCount(): number {
  return Math.max(0, MAX_COUNT - getAnalysisCount());
}
