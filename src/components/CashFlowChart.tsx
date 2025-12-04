import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import type { MonthlyTrendingData } from '../types/financial.types';
import { formatCurrency, getShortMonth } from '../utils/formatters';

interface CashFlowChartProps {
  data: MonthlyTrendingData[];
  criticalThreshold?: number;
}

const CashFlowChart = ({ data, criticalThreshold = 15000 }: CashFlowChartProps) => {
  const chartData = data.map((item) => ({
    month: getShortMonth(item.month),
    cash: item.ending_cash,
    ar: item.ending_ar,
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-border-gray rounded shadow-lg">
          <p className="text-sm font-medium mb-2">{payload[0].payload.month}</p>
          <p className="text-sm text-primary-blue">
            Cash: {formatCurrency(payload[0].value)}
          </p>
          {payload[1] && (
            <p className="text-sm text-warning-orange">
              A/R: {formatCurrency(payload[1].value)}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white border border-border-gray rounded-lg p-6 shadow-sm">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Cash Position Trend</h2>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="month"
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine
              y={criticalThreshold}
              stroke="#ef4444"
              strokeDasharray="5 5"
              label={{
                value: 'Critical Level',
                position: 'right',
                fill: '#ef4444',
                fontSize: 12,
              }}
            />
            <Line
              type="monotone"
              dataKey="cash"
              stroke="#2563eb"
              strokeWidth={3}
              name="Cash on Hand"
              dot={{ fill: '#2563eb', r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="ar"
              stroke="#f59e0b"
              strokeWidth={2}
              name="Accounts Receivable"
              dot={{ fill: '#f59e0b', r: 4 }}
              strokeDasharray="5 5"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-primary-blue"></div>
          <span className="text-neutral-gray">Cash on Hand</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-warning-orange border-dashed"></div>
          <span className="text-neutral-gray">Accounts Receivable</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-danger-red border-dashed"></div>
          <span className="text-neutral-gray">Critical Threshold</span>
        </div>
      </div>
    </div>
  );
};

export default CashFlowChart;
