import { useState } from 'react';
import { Plus } from 'lucide-react';
import ShipmentTable from "./app/components/ShipmentTable";
import SummaryPanel from "./app/components/SummaryPanel";
import RecentPredictions from "./app/components/RecentPredictions";
import { Shipment, PredictionHistory } from './app/types';

export default function App() {
  const [shipments, setShipments] = useState<Shipment[]>([
    {
      id: '1',
      loadDate: '',
      loadCode: '',
      unloadCode: '',
      payweight: '',
      distributionCode: '',
      crossdock: 'No',
      adr: 'No',
      express: 'No',
      thermo: 'No',
      distance: '',
      intermodal: 'No',
      predictedCategory: null
    }
  ]);

  const [history, setHistory] = useState<PredictionHistory[]>([]);
  const [isPredicting, setIsPredicting] = useState(false);

  const addShipment = () => {
    const newShipment: Shipment = {
      id: Date.now().toString(),
      loadDate: '',
      loadCode: '',
      unloadCode: '',
      payweight: '',
      distributionCode: '',
      crossdock: 'No',
      adr: 'No',
      express: 'No',
      thermo: 'No',
      distance: '',
      intermodal: 'No',
      predictedCategory: null
    };
    setShipments([...shipments, newShipment]);
  };

  const removeShipment = (id: string) => {
    if (shipments.length > 1) {
      setShipments(shipments.filter(s => s.id !== id));
    }
  };

  const updateShipment = (id: string, field: keyof Shipment, value: string) => {
    setShipments(shipments.map(s =>
      s.id === id ? { ...s, [field]: value } : s
    ));
  };

  const predictCategories = async () => {
    setIsPredicting(true);

    // Simulate API call with mock predictions
    await new Promise(resolve => setTimeout(resolve, 1000));

    const categories = ['A', 'B', 'C', 'D', 'E'];
    const updatedShipments = shipments.map((shipment) => ({
      ...shipment,
      predictedCategory: categories[Math.floor(Math.random() * categories.length)]
    }));

    setShipments(updatedShipments);

    // Add to history
    const historyEntry: PredictionHistory = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleString(),
      shipmentCount: shipments.length,
      shipments: updatedShipments
    };
    setHistory([historyEntry, ...history].slice(0, 5));

    setIsPredicting(false);
  };

  const getCategoryDistribution = () => {
    const distribution: Record<string, number> = {};
    shipments.forEach(s => {
      if (s.predictedCategory) {
        distribution[s.predictedCategory] = (distribution[s.predictedCategory] || 0) + 1;
      }
    });
    return distribution;
  };

  const predictedCount = shipments.filter(s => s.predictedCategory).length;

  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm">
        <div className="max-w-[1800px] mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-[32px] font-semibold text-[#1e3a8a] mb-1">
                KLG Shipment Category Predictor
              </h1>
              <p className="text-[15px] text-muted-foreground">
                Predict shipment price categories using historical transport data
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={addShipment}
                className="flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-[#cbd5e1] text-foreground rounded-lg hover:bg-[#f8fafc] hover:border-[#94a3b8] transition-all"
              >
                <Plus className="w-5 h-5" />
                Add Shipment
              </button>
              <button
                onClick={predictCategories}
                disabled={isPredicting || shipments.length === 0}
                className="px-8 py-2.5 bg-[#dc2626] text-white rounded-lg hover:bg-[#b91c1c] disabled:bg-[#cbd5e1] disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
              >
                {isPredicting ? 'Predicting...' : 'Predict Categories'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1800px] mx-auto px-8 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Table Section */}
          <div className="xl:col-span-3">
            <ShipmentTable
              shipments={shipments}
              updateShipment={updateShipment}
              removeShipment={removeShipment}
            />
          </div>

          {/* Summary Panel */}
          <div className="xl:col-span-1">
            <SummaryPanel
              totalShipments={shipments.length}
              predictedCount={predictedCount}
              categoryDistribution={getCategoryDistribution()}
            />
          </div>
        </div>

        {/* Recent Predictions */}
        {history.length > 0 && (
          <div className="mt-8">
            <RecentPredictions history={history} />
          </div>
        )}
      </main>
    </div>
  );
}
