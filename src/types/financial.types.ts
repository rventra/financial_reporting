export interface FinancialData {
  report_metadata: ReportMetadata;
  executive_summary: ExecutiveSummary;
  kpis: KPIs;
  period: Period;
  revenue_analysis: RevenueAnalysis;
  cost_structure: CostStructure;
  cash_position: CashPosition;
  accounts_receivable_detail: AccountsReceivableDetail;
  risk_factors: RiskFactors;
  recommendations: Recommendations;
  monthly_trending_data: MonthlyTrendingData[];
}

export interface ReportMetadata {
  company_name: string;
  report_type: string;
  report_date: string;
  period_covered: {
    start_date: string;
    end_date: string;
    total_months: number;
    fiscal_year: number;
  };
  accounting_basis: string;
  currency: string;
  prepared_by: string;
  version: string;
}

export interface ExecutiveSummary {
  financial_health_score: number;
  financial_health_rating: string;
  key_highlights: string[];
  critical_action_items: string[];
}

export interface KPIs {
  profitability: {
    gross_revenue_accrual: number;
    gross_revenue_cash: number;
    total_cogs: number;
    gross_profit_accrual: number;
    gross_profit_cash: number;
    gross_margin_accrual_pct: number;
    gross_margin_cash_pct: number;
    total_operating_expenses: number;
    operating_income_accrual: number;
    operating_income_cash: number;
    operating_margin_accrual_pct: number;
    operating_margin_cash_pct: number;
    net_income_accrual: number;
    net_income_cash: number;
  };
  liquidity: {
    current_cash: number;
    accounts_receivable: number;
    accounts_payable: number;
    net_working_capital: number;
    current_ratio: number;
    quick_ratio: number;
    cash_runway_months: number;
  };
  efficiency: {
    days_sales_outstanding: number;
    collection_efficiency_pct: number;
    revenue_per_month: number;
    burn_rate_monthly: number;
    cogs_as_pct_of_revenue: number;
  };
  client_metrics: {
    total_active_clients: number;
    top_client_concentration_pct: number;
    top_3_client_concentration_pct: number;
    average_invoice_size: number;
    total_invoices_issued: number;
  };
  team_metrics?: {
    total_team_cost: number;
    internal_team_implied_cost: number;
    external_consultants_cost: number;
    revenue_per_team_dollar: number;
  };
}

export interface Period {
  inception_date: string;
  months_of_operation: number;
  reporting_date: string;
  fiscal_year: number;
}

export interface RevenueAnalysis {
  revenue_summary: {
    total_invoiced_accrual: number;
    total_collected_cash: number;
    outstanding_ar: number;
    collection_rate_pct: number;
    voided_invoices: number;
  };
  revenue_by_accounting_basis: {
    accrual_basis: {
      total: number;
      description: string;
    };
    cash_basis: {
      total: number;
      description: string;
    };
    reconciliation: {
      accrual_revenue: number;
      less_outstanding_ar: number;
      plus_voided_adjustments: number;
      cash_revenue: number;
    };
  };
  revenue_by_client: RevenueByClient[];
  revenue_by_month: RevenueByMonth[];
  revenue_concentration_risk: {
    top_1_client_pct: number;
    top_3_clients_pct: number;
    top_5_clients_pct: number;
    herfindahl_index: number;
    risk_assessment: string;
    recommendation: string;
  };
}

export interface RevenueByClient {
  client_name: string;
  total_invoiced: number;
  total_collected: number;
  outstanding_ar: number;
  pct_of_total_revenue: number;
  number_of_invoices: number;
  avg_invoice_size: number;
  first_invoice_date: string;
  last_invoice_date: string;
  collection_rate_pct: number;
  status: string;
}

export interface RevenueByMonth {
  month: string;
  invoiced: number;
  collected: number;
  outstanding_ar_eom: number;
}

export interface CostStructure {
  cogs_analysis: {
    total_cogs: number;
    cogs_as_pct_revenue: number;
    gross_profit: number;
    gross_margin_pct: number;
    cogs_by_category: CostCategory[];
  };
  operating_expenses_analysis: {
    total_operating_expenses: number;
    opex_as_pct_revenue: number;
    opex_by_category: ExpenseCategory[];
  };
  total_expenses_summary: {
    cogs_total: number;
    operating_expenses_total: number;
    total_cash_expenses: number;
    less_credit_card_rewards: number;
    net_cash_outflow: number;
  };
}

export interface CostCategory {
  category: string;
  total: number;
  pct_of_cogs: number;
  pct_of_revenue: number;
  subcategories?: Subcategory[];
}

export interface Subcategory {
  vendor: string;
  description: string;
  total: number;
  pct_of_category: number;
  status?: string;
  aging_days?: number;
  note?: string;
}

export interface ExpenseCategory {
  category: string;
  total: number;
  pct_of_opex: number;
}

export interface CashPosition {
  cash_accounts: CashAccount[];
  total_cash: number;
  cash_flow_summary: {
    period_start_date: string;
    period_end_date: string;
    opening_balance: number;
    cash_inflows: {
      shareholder_contributions: number;
      client_payments_received: number;
      credit_card_rewards: number;
      quickbooks_verification_deposits: number;
      total_inflows: number;
    };
    cash_outflows: {
      cogs_paid: number;
      operating_expenses_paid: number;
      shareholder_distributions: number;
      quickbooks_fees: number;
      nsf_returned_deposit: number;
      total_outflows: number;
    };
    net_cash_flow: number;
    ending_balance: number;
  };
  working_capital: {
    current_assets: {
      cash: number;
      accounts_receivable: number;
      total_current_assets: number;
    };
    current_liabilities: {
      accounts_payable: number;
      total_current_liabilities: number;
    };
    net_working_capital: number;
    current_ratio: number;
    quick_ratio: number;
  };
  cash_runway_analysis: {
    current_cash: number;
    monthly_burn_rate: number;
    months_of_runway: number;
    runway_status: string;
    minimum_recommended_cash: number;
    cash_deficit: number;
  };
  cash_conversion_cycle: {
    days_sales_outstanding: number;
    days_payable_outstanding: number;
    cash_conversion_cycle_days: number;
    assessment: string;
    industry_benchmark_dso: number;
    variance_from_benchmark: number;
  };
}

export interface CashAccount {
  account_name: string;
  account_type: string;
  balance: number;
  pct_of_total_cash: number;
}

export interface AccountsReceivableDetail {
  total_ar: number;
  ar_as_pct_of_revenue: number;
  number_of_outstanding_invoices: number;
  ar_by_client: ARByClient[];
  ar_aging_summary: {
    current_0_30_days: AgingBucket;
    days_31_60: AgingBucket;
    days_61_90: AgingBucket;
    days_91_plus: AgingBucket;
  };
}

export interface ARByClient {
  client: string;
  total_outstanding: number;
  pct_of_total_ar: number;
  number_of_invoices: number;
  oldest_invoice_date: string;
  newest_invoice_date: string;
  aging_days_weighted_avg: number;
  collection_risk: string;
}

export interface AgingBucket {
  amount: number;
  pct_of_total: number;
  number_of_invoices: number;
}

export interface RiskFactors {
  critical_risks: Risk[];
  operational_risks?: Risk[];
}

export interface Risk {
  risk_category: string;
  risk_level: string;
  description: string;
  impact: string;
  mitigation: string;
}

export interface Recommendations {
  immediate_actions: Action[];
  short_term_actions?: Action[];
}

export interface Action {
  priority: string;
  action: string;
  description: string;
  expected_impact: string;
}

export interface MonthlyTrendingData {
  month: string;
  revenue_invoiced: number;
  revenue_collected: number;
  expenses_paid: number;
  net_cash_flow: number;
  ending_cash: number;
  ending_ar: number;
  new_clients: number;
}

export type KPIFormat = 'currency' | 'percentage' | 'number' | 'text';
export type TrendDirection = 'up' | 'down' | 'neutral';
export type StatusType = 'critical' | 'warning' | 'good' | 'neutral';
