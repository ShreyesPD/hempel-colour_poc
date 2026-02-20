import type { Colour } from '@hempel/shared/types';

interface ColourSwatchProps {
  colour: Colour;
  selected?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onClick?: (colour: Colour) => void;
  onHover?: (colour: Colour | null) => void;
}

const sizeClasses = {
  sm: 'h-8 w-8 rounded',
  md: 'h-12 w-12 rounded-md',
  lg: 'h-16 w-16 rounded-lg',
} as const;

export function ColourSwatch({
  colour,
  selected = false,
  size = 'md',
  onClick,
  onHover,
}: ColourSwatchProps) {
  return (
    <button
      type="button"
      className={`${sizeClasses[size]} border-2 transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
        selected ? 'border-blue-600 ring-2 ring-blue-300' : 'border-gray-200'
      }`}
      style={{ backgroundColor: colour.hex }}
      onClick={() => onClick?.(colour)}
      onMouseEnter={() => onHover?.(colour)}
      onMouseLeave={() => onHover?.(null)}
      aria-label={`${colour.name} (${colour.hex})`}
      title={`${colour.name} — ${colour.sku}`}
    />
  );
}
