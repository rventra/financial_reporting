import type { KPIFormat, StatusType } from '../types/financial.types';
import { formatCurrency, formatPercentage, formatNumber } from '../utils/formatters';

interface KPICardProps {
  title: string;
  value: number | string;
  format: KPIFormat;
  status?: StatusType;
  subtitle?: string;
  className?: string;
}

const KPICard = ({ title, value, format, status, subtitle, className = '' }: KPICardProps) => {
  const formatValue = (val: number | string, fmt: KPIFormat): string => {
    if (typeof val === 'string') return val;

    switch (fmt) {
      case 'currency':
        return formatCurrency(val);
      case 'percentage':
        return formatPercentage(val);
      case 'number':
        return formatNumber(val);
      default:
        return String(val);
    }
  };

  const getStatusColor = (s?: StatusType): string => {
    if (!s) return 'border-border-gray';
    switch (s) {
      case 'critical':
        return 'border-status-critical';
      case 'warning':
        return 'border-warning-orange';
      case 'good':
        return 'border-success-green';
      default:
        return 'border-border-gray';
    }
  };

  const getStatusDot = (s?: StatusType): string => {
    if (!s) return '';
    switch (s) {
      case 'critical':
        return 'bg-status-critical';
      case 'warning':
        return 'bg-warning-orange';
      case 'good':
        return 'bg-success-green';
      default:
        return 'bg-neutral-gray';
    }
  };

  return (
    <div
      className={`bg-white border-2 ${getStatusColor(status)} rounded-lg p-4 shadow-sm ${className}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-neutral-gray uppercase tracking-wide">
            {title}
          </h3>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {formatValue(value, format)}
          </p>
          {subtitle && (
            <p className="mt-1 text-sm text-neutral-gray">{subtitle}</p>
          )}
        </div>
        {status && (
          <div className={`w-3 h-3 rounded-full ${getStatusDot(status)} flex-shrink-0 mt-1`} />
        )}
      </div>
    </div>
  );
};

export default KPICard;
