export interface Shipment {
  id: string;
  loadDate: string;
  loadCode: string;
  unloadCode: string;
  payweight: string;
  distributionCode: string;
  crossdock: 'Yes' | 'No';
  adr: 'Yes' | 'No';
  express: 'Yes' | 'No';
  thermo: 'Yes' | 'No';
  distance: string;
  intermodal: 'Yes' | 'No';
  predictedCategory: string | null;
<<<<<<< HEAD
=======
  confidencePercentage: number | null;
>>>>>>> dev-frontend
}

export interface PredictionHistory {
  id: string;
  timestamp: string;
  shipmentCount: number;
  shipments: Shipment[];
}
