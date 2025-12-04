import { useState, useMemo } from 'react';
import financialData from '../data/financial-data.json';
import type { FinancialData } from '../types/financial.types';
import KPICard from './KPICard';
import FilterControls from './FilterControls';
import RevenueChart from './RevenueChart';
import ClientBreakdown from './ClientBreakdown';
import CashFlowChart from './CashFlowChart';
import ARAgingTable from './ARAgingTable';
import ExpenseBreakdown from './ExpenseBreakdown';
import RiskMatrix from './RiskMatrix';
import { filterRevenueByMonth, filterMonthlyTrending, getMonthOptions } from '../utils/calculations';

const Dashboard = () => {
  const data = financialData as FinancialData;
  const [selectedMonths, setSelectedMonths] = useState<string[]>(['All']);

  const monthOptions = useMemo(() => getMonthOptions(data.revenue_analysis.revenue_by_month), []);

  const filteredRevenueData = useMemo(
    () => filterRevenueByMonth(data.revenue_analysis.revenue_by_month, selectedMonths),
    [selectedMonths]
  );

  const filteredTrendingData = useMemo(
    () => filterMonthlyTrending(data.monthly_trending_data, selectedMonths),
    [selectedMonths]
  );

  const handleFilterChange = (months: string[]) => {
    setSelectedMonths(months);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-border-gray shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {data.report_metadata.company_name}
              </h1>
              <p className="text-sm text-neutral-gray mt-1">
                Financial Dashboard • As of {data.report_metadata.report_date}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-neutral-gray">
                Period: {data.report_metadata.period_covered.start_date} to{' '}
                {data.report_metadata.period_covered.end_date}
              </p>
              <p className="text-sm text-neutral-gray">
                {data.report_metadata.period_covered.total_months} months operation
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Filter Controls */}
        <FilterControls
          months={monthOptions}
          selectedMonths={selectedMonths}
          onFilterChange={handleFilterChange}
        />

        {/* Executive Summary */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Executive Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard
              title="Financial Health Score"
              value={data.executive_summary.financial_health_score}
              format="number"
              subtitle="Out of 100"
              status={data.executive_summary.financial_health_score < 60 ? 'warning' : 'good'}
            />
            <KPICard
              title="Critical Action Items"
              value={data.executive_summary.critical_action_items.length}
              format="number"
              subtitle="Requires attention"
              status={data.executive_summary.critical_action_items.length > 3 ? 'critical' : 'good'}
            />
            <KPICard
              title="Cash Runway"
              value={`${data.kpis.liquidity.cash_runway_months} mos`}
              format="text"
              subtitle={`$${(data.kpis.liquidity.current_cash / 1000).toFixed(1)}K on hand`}
              status={data.kpis.liquidity.cash_runway_months < 3 ? 'critical' : 'good'}
            />
            <KPICard
              title="A/R Outstanding"
              value={data.kpis.liquidity.accounts_receivable}
              format="currency"
              subtitle={`${data.kpis.efficiency.days_sales_outstanding} DSO`}
              status={data.kpis.efficiency.days_sales_outstanding > 60 ? 'warning' : 'good'}
            />
          </div>
        </section>

        {/* Key Performance Indicators */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Performance Indicators</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-neutral-gray uppercase">Profitability</h3>
              <KPICard
                title="Gross Margin (Accrual)"
                value={data.kpis.profitability.gross_margin_accrual_pct}
                format="percentage"
              />
              <KPICard
                title="Operating Margin"
                value={data.kpis.profitability.operating_margin_accrual_pct}
                format="percentage"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-neutral-gray uppercase">Liquidity</h3>
              <KPICard
                title="Current Ratio"
                value={data.kpis.liquidity.current_ratio}
                format="number"
                subtitle="Current assets/liabilities"
              />
              <KPICard
                title="Working Capital"
                value={data.kpis.liquidity.net_working_capital}
                format="currency"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-neutral-gray uppercase">Efficiency</h3>
              <KPICard
                title="Collection Efficiency"
                value={data.kpis.efficiency.collection_efficiency_pct}
                format="percentage"
                status={data.kpis.efficiency.collection_efficiency_pct < 70 ? 'warning' : 'good'}
              />
              <KPICard
                title="COGS % of Revenue"
                value={data.kpis.efficiency.cogs_as_pct_of_revenue}
                format="percentage"
                status={data.kpis.efficiency.cogs_as_pct_of_revenue > 60 ? 'warning' : 'good'}
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-neutral-gray uppercase">Growth</h3>
              <KPICard
                title="Active Clients"
                value={data.kpis.client_metrics.total_active_clients}
                format="number"
              />
              <KPICard
                title="Avg Invoice Size"
                value={data.kpis.client_metrics.average_invoice_size}
                format="currency"
              />
            </div>
          </div>
        </section>

        {/* Revenue Analysis */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Revenue Analysis</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RevenueChart data={filteredRevenueData} />
            <ClientBreakdown
              data={data.revenue_analysis.revenue_by_client}
              concentrationRisk={data.revenue_analysis.revenue_concentration_risk.top_1_client_pct}
            />
          </div>
        </section>

        {/* Cash Flow */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Cash Flow & Position</h2>
          <CashFlowChart data={filteredTrendingData} />
        </section>

        {/* Cost Structure */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Cost Structure</h2>
          <ExpenseBreakdown costStructure={data.cost_structure} />
        </section>

        {/* Accounts Receivable */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Accounts Receivable</h2>
          <ARAgingTable
            arByClient={data.accounts_receivable_detail.ar_by_client}
            agingSummary={data.accounts_receivable_detail.ar_aging_summary}
          />
        </section>

        {/* Risk Factors & Recommendations */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Risk Factors & Recommendations
          </h2>
          <RiskMatrix
            criticalRisks={data.risk_factors.critical_risks}
            operationalRisks={data.risk_factors.operational_risks}
            immediateActions={data.recommendations.immediate_actions}
            shortTermActions={data.recommendations.short_term_actions}
          />
        </section>

        {/* Footer */}
        <footer className="text-center py-8 text-sm text-neutral-gray border-t border-border-gray">
          <p>
            Report generated on {data.report_metadata.report_date} •{' '}
            {data.report_metadata.version}
          </p>
          <p className="mt-1">
            Prepared by {data.report_metadata.prepared_by} •{' '}
            {data.report_metadata.accounting_basis}
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;
