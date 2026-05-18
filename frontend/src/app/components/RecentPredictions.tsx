import { Clock } from 'lucide-react';
import { PredictionHistory } from '../types';
import CategoryBadge from './CategoryBadge';

interface RecentPredictionsProps {
  history: PredictionHistory[];
}

export default function RecentPredictions({ history }: RecentPredictionsProps) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-border overflow-hidden">
      <div className="px-6 py-4 bg-[#f8fafc] border-b border-border">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#1e3a8a]" />
          <h2 className="text-[18px] font-semibold text-foreground">Recent Predictions</h2>
        </div>
      </div>

      <div className="divide-y divide-border">
        {history.map((entry) => (
          <div key={entry.id} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[13px] text-muted-foreground">
                  {entry.timestamp}
                </p>
                <p className="text-[14px] font-medium text-foreground mt-1">
                  {entry.shipmentCount} shipment{entry.shipmentCount !== 1 ? 's' : ''} predicted
                </p>
              </div>
              <div className="flex gap-2">
                {entry.shipments
                  .filter(s => s.predictedCategory)
                  .map((s, idx) => (
                    <CategoryBadge key={idx} category={s.predictedCategory!} />
                  ))}
              </div>
            </div>

            {/* Mini table preview */}
            <div className="overflow-x-auto">
              <table className="w-full text-[12px]">
                <thead>
                  <tr className="bg-[#f8fafc] border-y border-border">
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground">#</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Load Date</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Load Code</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Unload Code</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Payweight</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Distance</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Category</th>
                  </tr>
                </thead>
                <tbody>
                  {entry.shipments.slice(0, 3).map((shipment, idx) => (
                    <tr key={idx} className="border-b border-border last:border-0">
                      <td className="px-3 py-2 text-muted-foreground">{idx + 1}</td>
                      <td className="px-3 py-2">{shipment.loadDate || '-'}</td>
                      <td className="px-3 py-2">{shipment.loadCode || '-'}</td>
                      <td className="px-3 py-2">{shipment.unloadCode || '-'}</td>
                      <td className="px-3 py-2">{shipment.payweight || '-'}</td>
                      <td className="px-3 py-2">{shipment.distance || '-'}</td>
                      <td className="px-3 py-2">
                        {shipment.predictedCategory && (
                          <CategoryBadge category={shipment.predictedCategory} />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {entry.shipments.length > 3 && (
              <p className="text-[12px] text-muted-foreground mt-2 text-center">
                +{entry.shipments.length - 3} more shipment{entry.shipments.length - 3 !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
