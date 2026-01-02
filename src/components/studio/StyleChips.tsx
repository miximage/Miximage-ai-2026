import { StyleOption } from '@/lib/styleConstants';

interface StyleChipsProps {
  options: StyleOption[];
  selectedId: string;
  onSelect: (option: StyleOption) => void;
  label?: string;
  columns?: 2 | 3 | 4;
}

const StyleChips = ({ options, selectedId, onSelect, label, columns = 3 }: StyleChipsProps) => {
  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
  };

  return (
    <div className="space-y-1.5">
      {label && (
        <p className="section-label">{label}</p>
      )}
      <div className={`grid ${gridCols[columns]} gap-1`}>
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelect(option)}
            className={`style-chip ${selectedId === option.id ? 'active' : ''}`}
            title={option.value}
          >
            {option.labelTh}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StyleChips;

