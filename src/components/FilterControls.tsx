import { getShortMonth } from '../utils/formatters';

interface FilterControlsProps {
  months: string[];
  selectedMonths: string[];
  onFilterChange: (months: string[]) => void;
}

const FilterControls = ({ months, selectedMonths, onFilterChange }: FilterControlsProps) => {
  const handleMonthClick = (month: string) => {
    if (month === 'All') {
      onFilterChange(['All']);
    } else {
      const isSelected = selectedMonths.includes(month);
      const newSelection = isSelected
        ? selectedMonths.filter((m) => m !== month)
        : [...selectedMonths.filter((m) => m !== 'All'), month];

      onFilterChange(newSelection.length === 0 ? ['All'] : newSelection);
    }
  };

  const handleReset = () => {
    onFilterChange(['All']);
  };

  const isMonthSelected = (month: string): boolean => {
    if (month === 'All') {
      return selectedMonths.includes('All') || selectedMonths.length === 0;
    }
    return selectedMonths.includes(month);
  };

  return (
    <div className="bg-white border border-border-gray rounded-lg p-4 shadow-sm">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-neutral-gray">Filter by Month:</span>
          <div className="flex flex-wrap gap-2">
            {months.map((month) => (
              <button
                key={month}
                onClick={() => handleMonthClick(month)}
                className={`px-3 py-1 text-sm font-medium rounded transition-colors ${
                  isMonthSelected(month)
                    ? 'bg-primary-blue text-white'
                    : 'bg-light-gray text-neutral-gray hover:bg-gray-200'
                }`}
              >
                {month === 'All' ? 'All' : getShortMonth(month)}
              </button>
            ))}
          </div>
        </div>
        <button
          onClick={handleReset}
          className="px-4 py-1 text-sm font-medium text-primary-blue hover:text-primary-dark transition-colors"
        >
          Reset
        </button>
      </div>
      {selectedMonths.length > 0 && !selectedMonths.includes('All') && (
        <div className="mt-2 text-sm text-neutral-gray">
          Showing data for: {selectedMonths.map(getShortMonth).join(', ')}
        </div>
      )}
    </div>
  );
};

export default FilterControls;
