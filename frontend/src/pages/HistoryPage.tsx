import React, { useState, useEffect } from 'react';
import { 
  History, 
  Trash2, 
  Search, 
  Calendar, 
  ArrowRight, 
  CheckCircle, 
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Download
} from 'lucide-react';
import { getScanHistory, deleteScanById, clearAllScanHistory } from '../services/historyStorage';
import { ScanHistoryItem } from '../types';
import { ResultOverview } from '../components/results/ResultOverview';
import { AlternativesChart } from '../components/results/AlternativesChart';
import { ManagementTabs } from '../components/results/ManagementTabs';

export const HistoryPage: React.FC = () => {
  const [historyItems, setHistoryItems] = useState<ScanHistoryItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedScan, setSelectedScan] = useState<ScanHistoryItem | null>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const items = getScanHistory();
    setHistoryItems(items);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Delete this scan record?')) {
      deleteScanById(id);
      loadHistory();
      if (selectedScan?.id === id) {
        setSelectedScan(null);
      }
    }
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all saved scans?')) {
      clearAllScanHistory();
      loadHistory();
      setSelectedScan(null);
    }
  };

  const handleExportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(historyItems, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute('href', dataStr);
    dlAnchorElem.setAttribute('download', `agroleaf_scans_${Date.now()}.json`);
    dlAnchorElem.click();
  };

  const filteredHistory = historyItems.filter((item) => {
    const q = searchQuery.toLowerCase();
    return (
      item.predicted_crop.toLowerCase().includes(q) ||
      item.predicted_condition.toLowerCase().includes(q) ||
      item.timestamp.includes(q)
    );
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-forest-700 font-bold text-xs uppercase tracking-wider mb-1">
            <History className="w-4 h-4" />
            <span>Deployment-Compatible Persistence</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            Diagnostic Scan History
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Review past leaf analysis records saved privately on your device.
          </p>
        </div>

        {historyItems.length > 0 && (
          <div className="flex items-center space-x-2 self-start sm:self-auto">
            <button
              onClick={handleExportJson}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-gray-50 text-gray-700 font-bold text-xs flex items-center space-x-1.5 border border-gray-200 shadow-sm transition"
            >
              <Download className="w-3.5 h-3.5 text-forest-700" />
              <span>Export JSON</span>
            </button>
            <button
              onClick={handleClearAll}
              className="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs flex items-center space-x-1.5 border border-red-200 transition"
            >
              <Trash2 className="w-3.5 h-3.5 text-red-600" />
              <span>Clear All</span>
            </button>
          </div>
        )}
      </div>

      {selectedScan ? (
        /* Selected Scan View */
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-200">
            <button
              onClick={() => setSelectedScan(null)}
              className="px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold flex items-center space-x-1.5 transition"
            >
              <span>← Back to Scan History</span>
            </button>
            <span className="text-xs text-gray-400 font-mono">
              Scanned on {new Date(selectedScan.timestamp).toLocaleString()}
            </span>
          </div>

          <ResultOverview result={selectedScan.result} isSaved={true} />

          {selectedScan.result.alternatives && (
            <AlternativesChart alternatives={selectedScan.result.alternatives} />
          )}

          {selectedScan.result.condition_details && (
            <ManagementTabs condition={selectedScan.result.condition_details} />
          )}
        </div>
      ) : (
        /* History Items List */
        <div className="space-y-6">
          {historyItems.length > 0 && (
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search history by crop or disease name..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 shadow-sm"
              />
            </div>
          )}

          {historyItems.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-gray-200 space-y-4">
              <div className="w-16 h-16 rounded-full bg-forest-50 text-forest-700 flex items-center justify-center mx-auto">
                <History className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-gray-900">No Scan History Yet</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  When you analyze leaf photographs in the Scanner, genuine prediction records will be saved here automatically.
                </p>
              </div>
            </div>
          ) : filteredHistory.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center text-xs text-gray-500 border border-gray-100">
              No scans matching '{searchQuery}'.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredHistory.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedScan(item)}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-forest-100 shadow-soft hover:shadow-card cursor-pointer transition flex items-center justify-between gap-4 group hover:-translate-y-0.5"
                >
                  <div className="flex items-center space-x-4 min-w-0">
                    {/* Thumbnail */}
                    {item.thumbnail ? (
                      <img
                        src={item.thumbnail}
                        alt="Leaf thumbnail"
                        className="w-14 h-14 rounded-xl object-cover border border-forest-100 shrink-0"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-xl bg-forest-50 flex items-center justify-center text-forest-700 shrink-0">
                        <History className="w-6 h-6" />
                      </div>
                    )}

                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="bg-forest-100 text-forest-800 text-[10px] font-extrabold px-2 py-0.5 rounded border border-forest-200">
                          {item.predicted_crop}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center space-x-1 ${
                            item.is_healthy
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {item.is_healthy ? 'Healthy' : 'Affected'}
                        </span>
                      </div>

                      <h3 className="font-extrabold text-sm text-gray-900 truncate group-hover:text-forest-700 transition">
                        {item.predicted_condition}
                      </h3>

                      <p className="text-[11px] text-gray-400 font-mono">
                        {new Date(item.timestamp).toLocaleDateString()} • {item.confidence_percentage}% confidence
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      onClick={(e) => handleDelete(item.id, e)}
                      className="p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition"
                      title="Delete record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-forest-700 group-hover:translate-x-1 transition" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
