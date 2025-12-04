import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { RevenueByMonth } from '../types/financial.types';
import { formatCurrency, getShortMonth } from '../utils/formatters';

interface RevenueChartProps {
  data: RevenueByMonth[];
}

const RevenueChart = ({ data }: RevenueChartProps) => {
  const chartData = data.map((item) => ({
    month: getShortMonth(item.month),
    accrual: item.invoiced,
    cash: item.collected,
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-border-gray rounded shadow-lg">
          <p className="text-sm font-medium mb-2">{payload[0].payload.month}</p>
          <p className="text-sm text-primary-blue">
            Accrual: {formatCurrency(payload[0].value)}
          </p>
          <p className="text-sm text-success-green">
            Cash: {formatCurrency(payload[1].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white border border-border-gray rounded-lg p-6 shadow-sm">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Revenue Analysis by Month</h2>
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
            <Legend
              wrapperStyle={{ fontSize: '14px', paddingTop: '20px' }}
            />
            <Line
              type="monotone"
              dataKey="accrual"
              stroke="#2563eb"
              strokeWidth={2}
              name="Accrual Revenue"
              dot={{ fill: '#2563eb', r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="cash"
              stroke="#10b981"
              strokeWidth={2}
              name="Cash Revenue"
              dot={{ fill: '#10b981', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueChart;
