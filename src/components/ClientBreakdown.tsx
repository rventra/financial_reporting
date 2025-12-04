import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { RevenueByClient } from '../types/financial.types';
import { formatCurrency, formatPercentage } from '../utils/formatters';

interface ClientBreakdownProps {
  data: RevenueByClient[];
  concentrationRisk: number;
}

const ClientBreakdown = ({ data, concentrationRisk }: ClientBreakdownProps) => {
  const sortedData = [...data]
    .sort((a, b) => b.total_invoiced - a.total_invoiced)
    .slice(0, 10);

  const chartData = sortedData.map((client, index) => ({
    name: client.client_name.length > 20
      ? client.client_name.substring(0, 20) + '...'
      : client.client_name,
    fullName: client.client_name,
    revenue: client.total_invoiced,
    percentage: client.pct_of_total_revenue,
    isTop3: index < 3,
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-border-gray rounded shadow-lg">
          <p className="text-sm font-medium mb-1">{payload[0].payload.fullName}</p>
          <p className="text-sm text-primary-blue">
            Revenue: {formatCurrency(payload[0].value)}
          </p>
          <p className="text-sm text-neutral-gray">
            {formatPercentage(payload[0].payload.percentage)} of total
          </p>
        </div>
      );
    }
    return null;
  };

  const isHighRisk = concentrationRisk > 40;

  return (
    <div className="bg-white border border-border-gray rounded-lg p-6 shadow-sm">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Client Concentration</h2>
          <p className="text-sm text-neutral-gray mt-1">Revenue by Top Clients</p>
        </div>
        {isHighRisk && (
          <div className="flex items-center gap-2 bg-danger-red/10 px-3 py-1 rounded">
            <div className="w-2 h-2 rounded-full bg-danger-red"></div>
            <span className="text-sm font-medium text-danger-red">High Risk</span>
          </div>
        )}
      </div>

      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" horizontal={false} />
            <XAxis
              type="number"
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
            />
            <YAxis
              type="category"
              dataKey="name"
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
              width={95}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="revenue" radius={[0, 4, 4, 0]}>
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.isTop3 ? '#2563eb' : '#93c5fd'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {isHighRisk && (
        <div className="mt-4 p-3 bg-warning-orange/10 border border-warning-orange rounded">
          <p className="text-sm text-gray-900">
            <span className="font-semibold">Concentration Warning:</span> Top client represents{' '}
            {formatPercentage(concentrationRisk)} of total revenue. Consider diversifying client base.
          </p>
        </div>
      )}
    </div>
  );
};

export default ClientBreakdown;
