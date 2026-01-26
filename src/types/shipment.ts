export interface Shipment {
  shipmentId: string;
  status: 'pending' | 'IN_TRANSIT' | 'delivered';
  warehouse: string;
  compliance_status: 'PENDING' | 'APPROVED';
  last_updated: string;
  approved_by?: string;
  locked_at?: string;
  tenantId: string;


}