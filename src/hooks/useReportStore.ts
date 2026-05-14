import { useState, useEffect } from 'react';
import { ReportData } from '../lib/schema';
import { defaultPreset } from '../lib/presets';

const STORAGE_KEY = 'pdf_report_builder_draft';
const LAST_SAVED_KEY = 'pdf_report_builder_last_saved';

export function useReportStore(getCurrentData: () => ReportData) {
  const [hasDraft, setHasDraft] = useState(false);
  const [lastSavedTime, setLastSavedTime] = useState<string | null>(null);

  // Check for existing draft on mount
  useEffect(() => {
    try {
      const draft = localStorage.getItem(STORAGE_KEY);
      const savedTime = localStorage.getItem(LAST_SAVED_KEY);
      if (draft) {
        setHasDraft(true);
        if (savedTime) setLastSavedTime(savedTime);
      }
    } catch (e) {
      console.error('Failed to read draft from localStorage', e);
    }
  }, []);

  // Auto-save timer every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      try {
        const data = getCurrentData();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        const timeStr = new Date().toLocaleTimeString();
        localStorage.setItem(LAST_SAVED_KEY, timeStr);
        setLastSavedTime(timeStr);
        setHasDraft(true);
      } catch (e) {
        console.error('Auto-save failed', e);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [getCurrentData]);

  // Save draft immediately on manual trigger
  const saveDraftNow = (data: ReportData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      const timeStr = new Date().toLocaleTimeString();
      localStorage.setItem(LAST_SAVED_KEY, timeStr);
      setLastSavedTime(timeStr);
      setHasDraft(true);
      return true;
    } catch (e) {
      console.error('Manual save failed', e);
      return false;
    }
  };

  // Load draft from storage
  const loadDraft = (): ReportData | null => {
    try {
      const draft = localStorage.getItem(STORAGE_KEY);
      if (draft) {
        return JSON.parse(draft) as ReportData;
      }
    } catch (e) {
      console.error('Failed to parse draft', e);
    }
    return null;
  };

  // Clear draft
  const clearDraft = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LAST_SAVED_KEY);
      setHasDraft(false);
      setLastSavedTime(null);
    } catch (e) {
      console.error('Failed to clear draft', e);
    }
  };

  return {
    hasDraft,
    lastSavedTime,
    saveDraftNow,
    loadDraft,
    clearDraft,
  };
}
