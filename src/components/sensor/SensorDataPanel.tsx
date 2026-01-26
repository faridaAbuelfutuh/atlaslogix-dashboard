import React from 'react';
import type { SensorData } from '../../types/sensor';
import Card from '../ui/Card';
import { formatDate } from '../../utils/dateFormatter';

interface SensorDataPanelProps {
  sensorData: SensorData | undefined;
  loading: boolean;
  error: string | null;
}

const SensorDataPanel: React.FC<SensorDataPanelProps> = ({ sensorData, loading, error }) => {
  if (loading) {
    return <p className="text-body-base text-muted-text">Loading sensor data...</p>;
  }

  if (error) {
    return <p className="text-body-base text-red-500">Error: {error}</p>;
  }

  if (!sensorData) {
    return <p className="text-body-base text-muted-text">No sensor data available for this shipment.</p>;
  }

  return (
    <Card className="mt-6">
      <h3 className="text-h3 text-ink-text font-semibold mb-4">Sensor Data</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-border-light">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-text uppercase tracking-wider">
                Timestamp
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-text uppercase tracking-wider">
                Confidence
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-text uppercase tracking-wider">
                Shipment ID
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-border-light">
            {/* {sensorData.map((data, index) => ( */}
              <tr key={sensorData.timestamp}>
                <td className="px-6 py-4 whitespace-nowrap text-body-sm text-ink-text">
                  {formatDate(sensorData.timestamp)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-body-sm text-ink-text">
                  {sensorData.confidence }
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-body-sm text-ink-text">
                  {sensorData.shipmentId}
                </td>
              </tr>
            {/* ))} */}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default SensorDataPanel;