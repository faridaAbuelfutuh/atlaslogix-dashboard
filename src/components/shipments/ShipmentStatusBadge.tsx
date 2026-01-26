import React from 'react';
import Badge from '../ui/Badge';
import type { Shipment } from '../../types/shipment';

interface ShipmentStatusBadgeProps {
  status: string; // Accepts both Shipment['status'] and Shipment['compliance_status']
}

const ShipmentStatusBadge: React.FC<ShipmentStatusBadgeProps> = ({ status }) => {
  let variant: 'success' | 'warning' | 'info' | 'danger' | 'default' = 'default';
  let text = status;

  switch (status) {
    case 'delivered':
      variant = 'success';
      break;
    case 'approved':
      variant = 'success';
      break;
    case 'in_transit':
      variant = 'info';
      break;
    case 'pending':
      variant = 'warning';
      break;
    default:
      break;
  }

  return <Badge variant={variant}>{text}</Badge>;
};

export default ShipmentStatusBadge;