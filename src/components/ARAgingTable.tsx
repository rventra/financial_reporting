import { useState } from 'react';
import type { ARByClient, AgingBucket } from '../types/financial.types';
import { formatCurrency, formatPercentage } from '../utils/formatters';

interface ARAgingTableProps {
  arByClient: ARByClient[];
  agingSummary: {
    current_0_30_days: AgingBucket;
    days_31_60: AgingBucket;
    days_61_90: AgingBucket;
    days_91_plus: AgingBucket;
  };
}

type SortField = 'client' | 'amount' | 'aging' | 'risk';
type SortDirection = 'asc' | 'desc';

const ARAgingTable = ({ arByClient, agingSummary }: ARAgingTableProps) => {
  const [sortField, setSortField] = useState<SortField>('amount');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const getRiskColor = (risk: string): string => {
    const riskUpper = risk.toUpperCase();
    if (riskUpper.includes('HIGH')) return 'text-danger-red bg-danger-red/10';
    if (riskUpper.includes('MEDIUM')) return 'text-warning-orange bg-warning-orange/10';
    return 'text-success-green bg-success-green/10';
  };

  const getRiskLevel = (risk: string): string => {
    const riskUpper = risk.toUpperCase();
    if (riskUpper.includes('HIGH')) return 'HIGH';
    if (riskUpper.includes('MEDIUM')) return 'MEDIUM';
    return 'LOW';
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedData = [...arByClient].sort((a, b) => {
    let compareValue = 0;
    switch (sortField) {
      case 'client':
        compareValue = a.client.localeCompare(b.client);
        break;
      case 'amount':
        compareValue = a.total_outstanding - b.total_outstanding;
        break;
      case 'aging':
        compareValue = a.aging_days_weighted_avg - b.aging_days_weighted_avg;
        break;
      case 'risk':
        const riskOrder = { HIGH: 3, MEDIUM: 2, LOW: 1 };
        const aRisk = getRiskLevel(a.collection_risk);
        const bRisk = getRiskLevel(b.collection_risk);
        compareValue = (riskOrder[aRisk as keyof typeof riskOrder] || 0) - (riskOrder[bRisk as keyof typeof riskOrder] || 0);
        break;
    }
    return sortDirection === 'asc' ? compareValue : -compareValue;
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <span className="text-neutral-gray ml-1">↕</span>;
    return <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>;
  };

  return (
    <div className="bg-white border border-border-gray rounded-lg p-6 shadow-sm">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Accounts Receivable Aging</h2>

      {/* Aging Summary */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-success-green/10 border border-success-green/20 rounded p-3">
          <div className="text-xs font-medium text-neutral-gray uppercase">0-30 Days</div>
          <div className="text-xl font-bold text-gray-900 mt-1">
            {formatCurrency(agingSummary.current_0_30_days.amount)}
          </div>
          <div className="text-sm text-neutral-gray">
            {formatPercentage(agingSummary.current_0_30_days.pct_of_total)}
          </div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded p-3">
          <div className="text-xs font-medium text-neutral-gray uppercase">31-60 Days</div>
          <div className="text-xl font-bold text-gray-900 mt-1">
            {formatCurrency(agingSummary.days_31_60.amount)}
          </div>
          <div className="text-sm text-neutral-gray">
            {formatPercentage(agingSummary.days_31_60.pct_of_total)}
          </div>
        </div>
        <div className="bg-warning-orange/10 border border-warning-orange/20 rounded p-3">
          <div className="text-xs font-medium text-neutral-gray uppercase">61-90 Days</div>
          <div className="text-xl font-bold text-gray-900 mt-1">
            {formatCurrency(agingSummary.days_61_90.amount)}
          </div>
          <div className="text-sm text-neutral-gray">
            {formatPercentage(agingSummary.days_61_90.pct_of_total)}
          </div>
        </div>
        <div className="bg-danger-red/10 border border-danger-red/20 rounded p-3">
          <div className="text-xs font-medium text-neutral-gray uppercase">90+ Days</div>
          <div className="text-xl font-bold text-gray-900 mt-1">
            {formatCurrency(agingSummary.days_91_plus.amount)}
          </div>
          <div className="text-sm text-neutral-gray">
            {formatPercentage(agingSummary.days_91_plus.pct_of_total)}
          </div>
        </div>
      </div>

      {/* Client Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-border-gray">
              <th
                className="text-left py-3 px-4 text-sm font-semibold text-gray-900 cursor-pointer hover:bg-light-gray"
                onClick={() => handleSort('client')}
              >
                Client Name <SortIcon field="client" />
              </th>
              <th
                className="text-right py-3 px-4 text-sm font-semibold text-gray-900 cursor-pointer hover:bg-light-gray"
                onClick={() => handleSort('amount')}
              >
                Amount <SortIcon field="amount" />
              </th>
              <th className="text-center py-3 px-4 text-sm font-semibold text-gray-900">
                % of Total
              </th>
              <th
                className="text-center py-3 px-4 text-sm font-semibold text-gray-900 cursor-pointer hover:bg-light-gray"
                onClick={() => handleSort('aging')}
              >
                Avg Aging <SortIcon field="aging" />
              </th>
              <th
                className="text-center py-3 px-4 text-sm font-semibold text-gray-900 cursor-pointer hover:bg-light-gray"
                onClick={() => handleSort('risk')}
              >
                Risk <SortIcon field="risk" />
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((client, index) => (
              <tr
                key={index}
                className="border-b border-border-gray hover:bg-light-gray transition-colors"
              >
                <td className="py-3 px-4 text-sm text-gray-900">{client.client}</td>
                <td className="py-3 px-4 text-sm text-right font-medium text-gray-900">
                  {formatCurrency(client.total_outstanding)}
                </td>
                <td className="py-3 px-4 text-sm text-center text-neutral-gray">
                  {formatPercentage(client.pct_of_total_ar)}
                </td>
                <td className="py-3 px-4 text-sm text-center text-neutral-gray">
                  {client.aging_days_weighted_avg} days
                </td>
                <td className="py-3 px-4">
                  <div className="flex justify-center">
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded ${getRiskColor(client.collection_risk)}`}
                    >
                      {getRiskLevel(client.collection_risk)}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ARAgingTable;
