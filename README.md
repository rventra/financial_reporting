# North Castle Consulting Financial Dashboard

A professional, board-ready financial reporting dashboard built with React, TypeScript, and Tailwind CSS. This dashboard provides comprehensive financial analysis and visualizations for investment and operations committee reviews.

## Features

### Executive Summary
- Financial health score with visual indicators
- Critical action items tracking
- Cash runway analysis
- Accounts receivable overview

### Key Performance Indicators (KPIs)
- **Profitability Metrics**: Gross margin, operating margin, net income
- **Liquidity Metrics**: Current ratio, working capital, cash position
- **Efficiency Metrics**: Collection efficiency, DSO, COGS percentage
- **Growth Metrics**: Active clients, average invoice size

### Interactive Visualizations
- **Revenue Analysis**: Dual-line chart showing accrual vs cash revenue by month
- **Client Concentration**: Horizontal bar chart highlighting top clients and concentration risk
- **Cash Flow Trends**: Line chart with critical threshold indicators
- **Cost Structure**: Pie chart for COGS breakdown and bar charts for operating expenses
- **Accounts Receivable Aging**: Interactive sortable table with aging buckets
- **Risk Matrix**: Expandable risk factors with mitigation strategies
- **Action Items**: Prioritized recommendations with expected impacts

### Key Capabilities
- ✅ Month-by-month filtering across all visualizations
- ✅ Fully responsive design (desktop, tablet, mobile)
- ✅ Print-friendly styling for PDF export
- ✅ Clean, professional board-level presentation
- ✅ Type-safe TypeScript implementation
- ✅ Real-time data updates from JSON source

## Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 3
- **Charts**: Recharts
- **Type Safety**: TypeScript with strict mode

## Project Structure

```
financial-report/
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx          # Main dashboard container
│   │   ├── KPICard.tsx           # Reusable KPI display component
│   │   ├── RevenueChart.tsx      # Revenue visualization
│   │   ├── ClientBreakdown.tsx   # Client concentration analysis
│   │   ├── CashFlowChart.tsx     # Cash flow trends
│   │   ├── ARAgingTable.tsx      # Accounts receivable aging
│   │   ├── ExpenseBreakdown.tsx  # Category/vendor expenses
│   │   ├── RiskMatrix.tsx        # Risk factor display
│   │   └── FilterControls.tsx    # Date/month filtering
│   ├── data/
│   │   └── financial-data.json   # Financial data source
│   ├── types/
│   │   └── financial.types.ts    # TypeScript interfaces
│   ├── utils/
│   │   ├── formatters.ts         # Currency, percentage formatters
│   │   └── calculations.ts       # Helper calculations
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── dist/                          # Production build output
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd financial_reporting
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The dashboard will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Updating Financial Data

To update the dashboard with new financial data:

1. Open `src/data/financial-data.json`
2. Replace the contents with your updated JSON data
3. Ensure the JSON structure matches the existing format
4. Save the file
5. The dashboard will automatically reload with the new data (in development mode)

### JSON Data Structure

The dashboard expects a JSON file with the following top-level structure:

```json
{
  "report_metadata": { ... },
  "executive_summary": { ... },
  "kpis": { ... },
  "revenue_analysis": { ... },
  "cost_structure": { ... },
  "cash_position": { ... },
  "accounts_receivable_detail": { ... },
  "risk_factors": { ... },
  "recommendations": { ... },
  "monthly_trending_data": [ ... ]
}
```

See `src/types/financial.types.ts` for complete TypeScript interface definitions.

## Usage Guide

### Filtering Data

Use the month filter buttons at the top of the dashboard to:
- View all data by selecting **"All"**
- Filter to specific months by clicking individual month buttons
- Select multiple months to see aggregated data
- Click **"Reset"** to clear filters and return to "All"

Filtering affects:
- Revenue charts
- Cash flow visualization
- Monthly trending data

### Navigating the Dashboard

The dashboard is organized into clear sections:

1. **Executive Summary** - High-level overview with critical metrics
2. **Key Performance Indicators** - Detailed KPIs across four categories
3. **Revenue Analysis** - Revenue trends and client concentration
4. **Cash Flow & Position** - Cash runway and position tracking
5. **Cost Structure** - COGS and operating expense breakdown
6. **Accounts Receivable** - Aging analysis with sortable table
7. **Risk Factors & Recommendations** - Actionable insights

### Exporting to PDF

To create a PDF report:

1. Open the dashboard in your browser
2. Use your browser's print function (Ctrl+P / Cmd+P)
3. Select "Save as PDF" as the destination
4. Adjust settings as needed
5. Save the PDF

The dashboard uses print-friendly styling for optimal PDF output.

## Design Principles

- **Clean & Professional**: Board-level presentation quality
- **Data-First**: Focus on numbers and insights, minimal decoration
- **Scannable**: Clear hierarchy, important metrics prominent
- **Functional**: No gradients, no unnecessary animations
- **Print-Friendly**: Optimized for PDF export

### Color Palette

The dashboard uses a functional, professional color scheme:

- **Primary Blue** (#2563eb): Headers, primary actions
- **Success Green** (#10b981): Positive metrics, low risk
- **Warning Orange** (#f59e0b): Caution items, medium risk
- **Danger Red** (#ef4444): Critical issues, high risk
- **Neutral Gray** (#6b7280): Secondary text
- **Light Gray** (#f3f4f6): Backgrounds, cards

## Browser Support

The dashboard is tested and supported in:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint (if configured)

### TypeScript Configuration

The project uses strict TypeScript with the following key settings:
- Strict mode enabled
- No implicit any
- Strict null checks
- Type-only imports for better code splitting

## Contributing

When contributing to this project:

1. Maintain type safety - all new code should be fully typed
2. Follow the existing component structure
3. Update types in `financial.types.ts` if modifying data structures
4. Test responsive design on mobile, tablet, and desktop
5. Ensure print-friendly styling is preserved

## License

[Specify your license here]

## Support

For questions or issues:
- Review the TypeScript interfaces in `src/types/financial.types.ts`
- Check the component documentation inline
- Verify JSON data structure matches expected format

## Changelog

### Version 1.0.0
- Initial release
- Full dashboard implementation
- All KPIs and visualizations
- Month filtering
- Responsive design
- Print-friendly styling
