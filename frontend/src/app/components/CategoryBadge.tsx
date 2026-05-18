interface CategoryBadgeProps {
  category: string;
}

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  'A': { bg: '#dcfce7', text: '#166534', border: '#86efac' },
  'B': { bg: '#dbeafe', text: '#1e40af', border: '#93c5fd' },
  'C': { bg: '#fef3c7', text: '#92400e', border: '#fcd34d' },
  'D': { bg: '#fed7aa', text: '#9a3412', border: '#fdba74' },
  'E': { bg: '#fecaca', text: '#991b1b', border: '#fca5a5' },
};

export default function CategoryBadge({ category }: CategoryBadgeProps) {
  const colors = categoryColors[category] || categoryColors['C'];

  return (
    <div
      className="inline-flex items-center justify-center px-3 py-1.5 rounded-md border-2 min-w-[50px]"
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
        borderColor: colors.border,
      }}
    >
      <span className="text-[13px] font-semibold">{category}</span>
    </div>
  );
}
