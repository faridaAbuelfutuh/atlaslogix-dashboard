import { apiClient } from './api';
import type { SensorData } from '../types/sensor';

export const getSensorDataForShipment = async (shipmentId: string): Promise<SensorData> => {
  const response = await apiClient.get<SensorData>(`/shipments/${shipmentId}/sensor-data`);
  console.log('Sensor data response:', response);
  return response.data;
};

export const getLiveSensorStream = (onData: (data: SensorData) => void, onError: (event: Event) => void) => {
  const eventSource = new EventSource(`${apiClient.defaults.baseURL}/stream/sensor-data`);

  eventSource.onmessage = (event) => {
    onData(JSON.parse(event.data));
  };

  eventSource.onerror = (error) => {
    onError(error);
    eventSource.close();
  };

  return () => {
    eventSource.close();
  };
};
