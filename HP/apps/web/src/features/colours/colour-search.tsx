import { COLOUR_FAMILIES, PAINT_FINISHES } from '@hempel/shared/constants';

interface ColourSearchProps {
  search: string;
  family: string;
  finish: string;
  onSearchChange: (value: string) => void;
  onFamilyChange: (value: string) => void;
  onFinishChange: (value: string) => void;
  onClear: () => void;
  resultCount?: number;
}

export function ColourSearch({
  search,
  family,
  finish,
  onSearchChange,
  onFamilyChange,
  onFinishChange,
  onClear,
  resultCount,
}: ColourSearchProps) {
  const hasFilters = search || family || finish;

  return (
    <div className="flex flex-col gap-2">
      <input
        type="text"
        placeholder="Search by name or code..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        aria-label="Search colours"
      />
      <div className="flex gap-2">
        <select
          value={family}
          onChange={(e) => onFamilyChange(e.target.value)}
          className="flex-1 rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none"
          aria-label="Filter by colour family"
        >
          <option value="">All families</option>
          {COLOUR_FAMILIES.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
        <select
          value={finish}
          onChange={(e) => onFinishChange(e.target.value)}
          className="flex-1 rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none"
          aria-label="Filter by finish"
        >
          <option value="">All finishes</option>
          {PAINT_FINISHES.map((f) => (
            <option key={f} value={f} className="capitalize">
              {f}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-center justify-between text-xs text-gray-400">
        {resultCount !== undefined && (
          <span>
            {resultCount} colour{resultCount !== 1 ? 's' : ''}
          </span>
        )}
        {hasFilters && (
          <button
            type="button"
            onClick={onClear}
            className="text-blue-500 hover:text-blue-600"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
