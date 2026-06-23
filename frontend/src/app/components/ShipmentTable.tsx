import { Trash2 } from 'lucide-react';
import { Shipment } from '../types';
import CategoryBadge from './CategoryBadge';

interface ShipmentTableProps {
  shipments: Shipment[];
  updateShipment: (id: string, field: keyof Shipment, value: string) => void;
  removeShipment: (id: string) => void;
}

export default function ShipmentTable({ shipments, updateShipment, removeShipment }: ShipmentTableProps) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#1e3a8a] text-white">
              <th className="px-3 py-4 text-left text-[13px] font-semibold min-w-[60px]">#</th>
              <th className="px-3 py-4 text-left text-[13px] font-semibold min-w-[140px]">Load Date</th>
              <th className="px-3 py-4 text-left text-[13px] font-semibold min-w-[110px]">Load Code</th>
              <th className="px-3 py-4 text-left text-[13px] font-semibold min-w-[120px]">Unload Code</th>
              <th className="px-3 py-4 text-left text-[13px] font-semibold min-w-[110px]">Payweight</th>
              <th className="px-3 py-4 text-left text-[13px] font-semibold min-w-[130px]">Distrib. Code</th>
              <th className="px-3 py-4 text-left text-[13px] font-semibold min-w-[110px]">Crossdock</th>
              <th className="px-3 py-4 text-left text-[13px] font-semibold min-w-[90px]">ADR</th>
              <th className="px-3 py-4 text-left text-[13px] font-semibold min-w-[100px]">Express</th>
              <th className="px-3 py-4 text-left text-[13px] font-semibold min-w-[100px]">Thermo</th>
              <th className="px-3 py-4 text-left text-[13px] font-semibold min-w-[110px]">Distance</th>
              <th className="px-3 py-4 text-left text-[13px] font-semibold min-w-[110px]">Intermodal</th>
              <th className="px-3 py-4 text-left text-[13px] font-semibold min-w-[160px]">
                Prediction
              </th>
              <th className="px-3 py-4 text-center text-[13px] font-semibold min-w-[60px]">Action</th>
            </tr>
          </thead>

          <tbody>
            {shipments.map((shipment, index) => (
              <tr
                key={shipment.id}
                className="border-b border-border hover:bg-[#f8fafc] transition-colors"
              >
                <td className="px-3 py-3 text-[13px] text-muted-foreground font-medium">
                  {index + 1}
                </td>

                <td className="px-3 py-3">
                  <input
                    type="date"
                    value={shipment.loadDate}
                    onChange={(e) => updateShipment(shipment.id, 'loadDate', e.target.value)}
                    className="w-full px-3 py-2 text-[13px] border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] bg-input-background"
                  />
                </td>

                <td className="px-3 py-3">
                  <input
                    type="text"
                    value={shipment.loadCode}
                    onChange={(e) => updateShipment(shipment.id, 'loadCode', e.target.value)}
                    placeholder="e.g. 1000"
                    className="w-full px-3 py-2 text-[13px] border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] bg-input-background"
                  />
                </td>

                <td className="px-3 py-3">
                  <input
                    type="text"
                    value={shipment.unloadCode}
                    onChange={(e) => updateShipment(shipment.id, 'unloadCode', e.target.value)}
                    placeholder="e.g. 2000"
                    className="w-full px-3 py-2 text-[13px] border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] bg-input-background"
                  />
                </td>

                <td className="px-3 py-3">
                  <input
                    type="number"
                    value={shipment.payweight}
                    onChange={(e) => updateShipment(shipment.id, 'payweight', e.target.value)}
                    placeholder="kg"
                    className="w-full px-3 py-2 text-[13px] border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] bg-input-background"
                  />
                </td>

                <td className="px-3 py-3">
                  <input
                    type="text"
                    value={shipment.distributionCode}
                    onChange={(e) => updateShipment(shipment.id, 'distributionCode', e.target.value)}
                    placeholder="Code"
                    className="w-full px-3 py-2 text-[13px] border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] bg-input-background"
                  />
                </td>

                <td className="px-3 py-3">
                  <select
                    value={shipment.crossdock}
                    onChange={(e) => updateShipment(shipment.id, 'crossdock', e.target.value)}
                    className="w-full px-3 py-2 text-[13px] border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] bg-input-background"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </td>

                <td className="px-3 py-3">
                  <select
                    value={shipment.adr}
                    onChange={(e) => updateShipment(shipment.id, 'adr', e.target.value)}
                    className="w-full px-3 py-2 text-[13px] border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] bg-input-background"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </td>

                <td className="px-3 py-3">
                  <select
                    value={shipment.express}
                    onChange={(e) => updateShipment(shipment.id, 'express', e.target.value)}
                    className="w-full px-3 py-2 text-[13px] border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] bg-input-background"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </td>

                <td className="px-3 py-3">
                  <select
                    value={shipment.thermo}
                    onChange={(e) => updateShipment(shipment.id, 'thermo', e.target.value)}
                    className="w-full px-3 py-2 text-[13px] border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] bg-input-background"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </td>

                <td className="px-3 py-3">
                  <input
                    type="number"
                    value={shipment.distance}
                    onChange={(e) => updateShipment(shipment.id, 'distance', e.target.value)}
                    placeholder="km"
                    className="w-full px-3 py-2 text-[13px] border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] bg-input-background"
                  />
                </td>

                <td className="px-3 py-3">
                  <select
                    value={shipment.intermodal}
                    onChange={(e) => updateShipment(shipment.id, 'intermodal', e.target.value)}
                    className="w-full px-3 py-2 text-[13px] border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] bg-input-background"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </td>

                <td className="px-3 py-3">
                  {shipment.predictedCategory ? (
                    <div className="flex flex-col gap-1">
                      <CategoryBadge category={shipment.predictedCategory} />

                      <span className="text-[12px] text-muted-foreground">
                        {shipment.confidencePercentage !== null &&
                        shipment.confidencePercentage !== undefined
                          ? `${shipment.confidencePercentage}% confidence`
                          : 'Confidence not available'}
                      </span>
                    </div>
                  ) : (
                    <span className="text-[13px] text-muted-foreground italic">-</span>
                  )}
                </td>

                <td className="px-3 py-3 text-center">
                  <button
                    onClick={() => removeShipment(shipment.id)}
                    disabled={shipments.length === 1}
                    className="p-2 text-destructive hover:bg-destructive/10 rounded-md transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Remove shipment"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}