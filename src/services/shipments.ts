import { apiClient } from './api';
import type { Shipment } from '../types/shipment';

export const getShipments = async (tenantId: string): Promise<Shipment[]> => {
  const response = await apiClient.get<{ results: Shipment[] }>(`/tenants/${tenantId}/shipments`);
  console.log('Shipments response:', response.data.results);
  return response.data.results;
};

export const getShipmentDetails = async (shipmentId: string): Promise<Shipment> => {
  const response = await apiClient.get<Shipment>(`/shipments/${shipmentId}`);
  return response.data;
};