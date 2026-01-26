import React from 'react';
import ShipmentsList from '../components/shipments/ShipmentsList';
import { useShipments } from '../hooks/useShipments';

const Dashboard: React.FC = () => {
  const { shipments, loading, error } = useShipments();

  return (
    <div className="p-6">
      <h2 className="text-h2 text-ink-text mb-6">Shipments Overview</h2>
      <ShipmentsList shipments={shipments} loading={loading} error={error} />
    </div>
  );
};

export default Dashboard;
