import type { FinancialData, RevenueByMonth, MonthlyTrendingData } from '../types/financial.types';

/**
 * Filter revenue by month data based on selected months
 */
export const filterRevenueByMonth = (
  data: RevenueByMonth[],
  selectedMonths: string[]
): RevenueByMonth[] => {
  if (selectedMonths.length === 0 || selectedMonths.includes('All')) {
    return data;
  }
  return data.filter((item) => selectedMonths.includes(item.month));
};

/**
 * Filter monthly trending data based on selected months
 */
export const filterMonthlyTrending = (
  data: MonthlyTrendingData[],
  selectedMonths: string[]
): MonthlyTrendingData[] => {
  if (selectedMonths.length === 0 || selectedMonths.includes('All')) {
    return data;
  }
  return data.filter((item) => selectedMonths.includes(item.month));
};

/**
 * Calculate aggregated KPIs for filtered months
 */
export const calculateFilteredKPIs = (
  data: FinancialData,
  selectedMonths: string[]
) => {
  const isAllMonths = selectedMonths.length === 0 || selectedMonths.includes('All');

  if (isAllMonths) {
    return data.kpis;
  }

  const filteredMonths = data.monthly_trending_data.filter((item) =>
    selectedMonths.includes(item.month)
  );

  const totalInvoiced = filteredMonths.reduce((sum, m) => sum + m.revenue_invoiced, 0);
  const totalCollected = filteredMonths.reduce((sum, m) => sum + m.revenue_collected, 0);

  return {
    ...data.kpis,
    profitability: {
      ...data.kpis.profitability,
      gross_revenue_accrual: totalInvoiced,
      gross_revenue_cash: totalCollected,
    },
  };
};

/**
 * Get risk level color class
 */
export const getRiskLevelColor = (riskLevel: string): string => {
  const level = riskLevel.toUpperCase();
  if (level.includes('CRITICAL')) return 'status-critical';
  if (level.includes('HIGH')) return 'status-high';
  if (level.includes('MEDIUM')) return 'status-medium';
  return 'status-low';
};

/**
 * Get collection risk color
 */
export const getCollectionRiskColor = (risk: string): string => {
  const riskUpper = risk.toUpperCase();
  if (riskUpper.includes('HIGH')) return 'bg-danger-red';
  if (riskUpper.includes('MEDIUM')) return 'bg-warning-orange';
  return 'bg-success-green';
};

/**
 * Extract month options from data
 */
export const getMonthOptions = (data: RevenueByMonth[]): string[] => {
  return ['All', ...data.map((item) => item.month)];
};
