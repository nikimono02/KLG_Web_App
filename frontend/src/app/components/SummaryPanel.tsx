import { Package, CheckCircle2, BarChart3 } from 'lucide-react';

interface SummaryPanelProps {
  totalShipments: number;
  predictedCount: number;
  categoryDistribution: Record<string, number>;
}

export default function SummaryPanel({
  totalShipments,
  predictedCount,
  categoryDistribution
}: SummaryPanelProps) {
  return (
    <div className="space-y-4">
      {/* Total Shipments */}
      <div className="bg-white rounded-xl shadow-md border border-border p-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-[#dbeafe] rounded-lg">
            <Package className="w-5 h-5 text-[#1e40af]" />
          </div>
          <h3 className="text-[15px] font-semibold text-foreground">Total Shipments</h3>
        </div>
        <p className="text-[32px] font-bold text-[#1e3a8a]">{totalShipments}</p>
      </div>

      {/* Predictions Completed */}
      <div className="bg-white rounded-xl shadow-md border border-border p-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-[#dcfce7] rounded-lg">
            <CheckCircle2 className="w-5 h-5 text-[#166534]" />
          </div>
          <h3 className="text-[15px] font-semibold text-foreground">Predictions Done</h3>
        </div>
        <p className="text-[32px] font-bold text-[#166534]">{predictedCount}</p>
        <p className="text-[13px] text-muted-foreground mt-1">
          {totalShipments > 0
            ? `${Math.round((predictedCount / totalShipments) * 100)}% complete`
            : '0% complete'
          }
        </p>
      </div>

      {/* Category Distribution */}
      <div className="bg-white rounded-xl shadow-md border border-border p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-[#fef3c7] rounded-lg">
            <BarChart3 className="w-5 h-5 text-[#92400e]" />
          </div>
          <h3 className="text-[15px] font-semibold text-foreground">Category Distribution</h3>
        </div>

        {Object.keys(categoryDistribution).length > 0 ? (
          <div className="space-y-3">
            {Object.entries(categoryDistribution)
              .sort(([a], [b]) => a.localeCompare(b))
              .map(([category, count]) => (
                <div key={category} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-md flex items-center justify-center font-semibold text-[13px]"
                      style={{
                        backgroundColor: getCategoryColor(category),
                        color: getCategoryTextColor(category)
                      }}
                    >
                      {category}
                    </div>
                    <span className="text-[13px] text-foreground">Category {category}</span>
                  </div>
                  <span className="text-[15px] font-semibold text-foreground">{count}</span>
                </div>
              ))}
          </div>
        ) : (
          <p className="text-[13px] text-muted-foreground italic text-center py-4">
            No predictions yet
          </p>
        )}
      </div>
    </div>
  );
}

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    'A': '#dcfce7',
    'B': '#dbeafe',
    'C': '#fef3c7',
    'D': '#fed7aa',
    'E': '#fecaca',
  };
  return colors[category] || '#e5e7eb';
}

function getCategoryTextColor(category: string): string {
  const colors: Record<string, string> = {
    'A': '#166534',
    'B': '#1e40af',
    'C': '#92400e',
    'D': '#9a3412',
    'E': '#991b1b',
  };
  return colors[category] || '#374151';
}
