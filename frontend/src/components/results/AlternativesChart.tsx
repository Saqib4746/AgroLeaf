import React from 'react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell 
} from 'recharts';
import { PredictionAlternative } from '../../types';
import { BarChart2, Info } from 'lucide-react';

interface AlternativesChartProps {
  alternatives: PredictionAlternative[];
}

export const AlternativesChart: React.FC<AlternativesChartProps> = ({ alternatives }) => {
  const chartData = alternatives.map((alt) => ({
    name: alt.condition_name.length > 24 ? alt.condition_name.substring(0, 22) + '...' : alt.condition_name,
    fullName: alt.condition_name,
    crop: alt.crop,
    percentage: Math.round(alt.probability * 1000) / 10,
    isHealthy: alt.is_healthy,
  }));

  const colors = ['#15803d', '#22c55e', '#86efac', '#cbd5e1'];

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-forest-100 shadow-card space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-forest-50 rounded-xl text-forest-700">
            <BarChart2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-gray-900">
              Alternative Prediction Probabilities
            </h3>
            <p className="text-xs text-gray-500 font-medium">
              Softmax distribution across top candidate classes
            </p>
          </div>
        </div>

        <span className="text-[11px] font-mono font-semibold text-gray-500 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
          Top {chartData.length} Candidates
        </span>
      </div>

      {/* Chart Canvas */}
      <div className="h-52 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
          >
            <XAxis
              type="number"
              domain={[0, 100]}
              tick={{ fontSize: 11, fill: '#64748b' }}
              unit="%"
            />
            <YAxis
              type="category"
              dataKey="name"
              width={160}
              tick={{ fontSize: 11, fill: '#334155', fontWeight: 500 }}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-gray-900 text-white text-xs rounded-xl p-3 shadow-xl border border-gray-800 space-y-1">
                      <p className="font-bold text-emerald-400">{data.fullName}</p>
                      <p className="text-gray-300">Crop: {data.crop}</p>
                      <p className="font-mono text-base font-bold">{data.percentage}%</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="percentage" radius={[0, 8, 8, 0]} barSize={20}>
              {chartData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-gray-50 rounded-xl p-3 text-xs text-gray-600 flex items-start space-x-2 border border-gray-100">
        <Info className="w-4 h-4 text-forest-600 shrink-0 mt-0.5" />
        <p className="text-[11px] leading-relaxed">
          Evaluating alternative candidates is critical when symptoms overlap (e.g., Early Blight vs. Target Spot or Gray Leaf Spot vs. Blight).
        </p>
      </div>
    </div>
  );
};
