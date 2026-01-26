import React from 'react';
import type { Shipment } from '../../types/shipment';
import Card from '../ui/Card';
import ShipmentStatusBadge from './ShipmentStatusBadge';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

interface ShipmentsListProps {
  shipments: Shipment[];
  loading: boolean;
  error: string | null;
}

const ShipmentsList: React.FC<ShipmentsListProps> = ({ shipments, loading, error }) => {
  if (loading) {
    return <p>Loading shipments...</p>;
  }

  if (error) {
    return <p className="text-red-500">Error: {error}</p>;
  }
console.log('Shipments:', shipments);
  if (shipments.length === 0) {
    return <p>No shipments found.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {shipments.map((shipment) => (
        <Card key={shipment.shipmentId}>
          <Link to={`/shipment/${shipment.shipmentId}`} className="block">
            <h3 className="text-h3 text-ink-text font-semibold mb-2">Shipment ID: {shipment.shipmentId}</h3>
            <p className="text-muted-text mb-1">Warehouse: {shipment.warehouse}</p>
            <div className="flex items-center mb-2">
              <span className="text-muted-text mr-2">Status:</span>
              <ShipmentStatusBadge status={shipment.status} />
            </div>
            <p className="text-muted-text text-sm">
              Last Updated: {format(new Date(shipment.last_updated), 'MMM d, yyyy h:mm a')}
            </p>
            <p className="text-muted-text text-sm">
              {/* Compliance Status: <ShipmentStatusBadge status={shipment.compliance_status} /> */}
            </p>
          </Link>
        </Card>
      ))}
    </div>
  );
};

export default ShipmentsList;