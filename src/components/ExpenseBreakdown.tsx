import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import type { CostStructure } from '../types/financial.types';
import { formatCurrency, formatPercentage } from '../utils/formatters';

interface ExpenseBreakdownProps {
  costStructure: CostStructure;
}

const ExpenseBreakdown = ({ costStructure }: ExpenseBreakdownProps) => {
  const { cogs_analysis, operating_expenses_analysis } = costStructure;

  const cogsData = cogs_analysis.cogs_by_category.map((cat) => ({
    name: cat.category,
    value: cat.total,
    pct: cat.pct_of_cogs,
  }));

  const opexData = operating_expenses_analysis.opex_by_category
    .sort((a, b) => b.total - a.total)
    .slice(0, 8)
    .map((cat) => ({
      name: cat.category.replace('Office Expenses - ', ''),
      value: cat.total,
      pct: cat.pct_of_opex,
    }));

  const COLORS = ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#dbeafe', '#f59e0b', '#fbbf24', '#fcd34d'];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-border-gray rounded shadow-lg">
          <p className="text-sm font-medium mb-1">{payload[0].name}</p>
          <p className="text-sm text-primary-blue">
            {formatCurrency(payload[0].value)}
          </p>
          <p className="text-sm text-neutral-gray">
            {formatPercentage(payload[0].payload.pct)} of category
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white border border-border-gray rounded-lg p-6 shadow-sm">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Cost Structure Analysis</h2>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-light-gray rounded p-4">
          <div className="text-sm font-medium text-neutral-gray uppercase mb-2">
            Cost of Goods Sold (COGS)
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {formatCurrency(cogs_analysis.total_cogs)}
          </div>
          <div className="text-sm text-neutral-gray mt-1">
            {formatPercentage(cogs_analysis.cogs_as_pct_revenue)} of revenue
          </div>
        </div>
        <div className="bg-light-gray rounded p-4">
          <div className="text-sm font-medium text-neutral-gray uppercase mb-2">
            Operating Expenses (OpEx)
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {formatCurrency(operating_expenses_analysis.total_operating_expenses)}
          </div>
          <div className="text-sm text-neutral-gray mt-1">
            {formatPercentage(operating_expenses_analysis.opex_as_pct_revenue)} of revenue
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* COGS Breakdown */}
        <div>
          <h3 className="text-md font-semibold text-gray-900 mb-3">COGS Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={cogsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry: any) => `${entry.pct.toFixed(1)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {cogsData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {cogsData.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  ></div>
                  <span className="text-neutral-gray">{item.name}</span>
                </div>
                <span className="font-medium text-gray-900">{formatCurrency(item.value)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* OpEx Breakdown */}
        <div>
          <h3 className="text-md font-semibold text-gray-900 mb-3">Operating Expenses (Top 8)</h3>
          <div className="space-y-3">
            {opexData.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-900">{item.name}</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatCurrency(item.value)}
                  </span>
                </div>
                <div className="w-full bg-light-gray rounded-full h-2">
                  <div
                    className="bg-primary-blue h-2 rounded-full"
                    style={{ width: `${item.pct}%` }}
                  ></div>
                </div>
                <div className="text-xs text-neutral-gray mt-0.5">
                  {formatPercentage(item.pct)} of OpEx
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded">
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Key Insights</h4>
        <ul className="text-sm text-neutral-gray space-y-1">
          <li>• Gross margin: {formatPercentage(cogs_analysis.gross_margin_pct)}</li>
          <li>• COGS represents {formatPercentage(cogs_analysis.cogs_as_pct_revenue)} of revenue</li>
          <li>
            • Operating expenses are {formatPercentage(operating_expenses_analysis.opex_as_pct_revenue)} of revenue
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ExpenseBreakdown;
