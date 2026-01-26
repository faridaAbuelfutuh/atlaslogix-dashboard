import { apiClient } from './api';
import type { ComplianceReport } from '../types/compliance';

export const approveShipmentCompliance = async (shipmentId: string): Promise<void> => {
  await apiClient.post(`/shipments/${shipmentId}/compliance/approve`);
};

export const getComplianceReport = async (shipmentId: string): Promise<ComplianceReport> => {
  const response = await apiClient.get<ComplianceReport>(`/shipments/${shipmentId}/compliance/report`);
  console.log('Compliance report response:', response.data);
  return response.data;
};
