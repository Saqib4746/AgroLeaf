import { PredictionResult, ScanHistoryItem } from '../types';

const STORAGE_KEY = 'agroleaf_scan_history_v1';

export function saveScanToHistory(result: PredictionResult): ScanHistoryItem {
  const item: ScanHistoryItem = {
    id: result.id,
    timestamp: result.timestamp,
    thumbnail: result.imageUrl || '',
    predicted_crop: result.predicted_crop,
    predicted_condition: result.predicted_condition,
    raw_class: result.raw_class,
    confidence_percentage: result.confidence_percentage,
    is_healthy: result.is_healthy,
    is_uncertain: result.is_uncertain,
    result,
  };

  try {
    const existing = getScanHistory();
    // Prepend new scan, cap at 50 items to keep storage lean
    const updated = [item, ...existing.filter((s) => s.id !== item.id)].slice(0, 50);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.warn('Could not save to localStorage (likely quota exceeded):', err);
    // If quota exceeded, trim image URLs or drop older items
    try {
      const existing = getScanHistory().slice(0, 15);
      const updated = [item, ...existing];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed fallback storage:', e);
    }
  }

  return item;
}

export function getScanHistory(): ScanHistoryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error loading scan history:', err);
    return [];
  }
}

export function getScanById(id: string): ScanHistoryItem | undefined {
  const all = getScanHistory();
  return all.find((item) => item.id === id);
}

export function deleteScanById(id: string): boolean {
  try {
    const all = getScanHistory();
    const filtered = all.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  } catch (err) {
    console.error('Error deleting scan:', err);
    return false;
  }
}

export function clearAllScanHistory(): boolean {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (err) {
    console.error('Error clearing scan history:', err);
    return false;
  }
}
