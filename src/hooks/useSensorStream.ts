import { useState, useEffect, useRef } from 'react';
import type { SensorData } from '../types/sensor';
import { getSensorDataForShipment, getLiveSensorStream } from '../services/sensor';

interface UseSensorDataResult {
  sensorData: SensorData | undefined;
  loading: boolean;
  error: string | null;
}

interface UseLiveSensorStreamResult {
  liveSensorData: SensorData | null;
  streamError: string | null;
  isStreaming: boolean;
  startStream: () => void;
  stopStream: () => void;
}

export const useSensorData = (shipmentId: string | undefined): UseSensorDataResult => {
  const [sensorData, setSensorData] = useState<SensorData>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!shipmentId) {
      setError('Shipment ID is missing for sensor data.');
      setLoading(false);
      return;
    }

    const fetchSensorData = async () => {
      try {
        setLoading(true);
        const data = await getSensorDataForShipment(shipmentId);
        setSensorData(data);
      } catch (err) {
        setError('Failed to fetch sensor data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSensorData();
  }, [shipmentId]);

  return { sensorData, loading, error };
};

export const useLiveSensorStream = (): UseLiveSensorStreamResult => {
  const [liveSensorData, setLiveSensorData] = useState<SensorData | null>(null);
  const [streamError, setStreamError] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const eventSourceRef = useRef<EventSource | null>(null);

  const startStream = () => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    setIsStreaming(true);
    setStreamError(null);
    eventSourceRef.current = new EventSource(`${import.meta.env.VITE_API_BASE_URL}/stream/sensor-data`);

    eventSourceRef.current.onmessage = (event) => {
      setLiveSensorData(JSON.parse(event.data));
    };

    eventSourceRef.current.onerror = (error) => {
      setStreamError('Live stream error.');
      console.error('EventSource error:', error);
      setIsStreaming(false);
      eventSourceRef.current?.close();
    };
  };

  const stopStream = () => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }
    setIsStreaming(false);
  };

  useEffect(() => {
    return () => {
      stopStream();
    };
  }, []);

  return { liveSensorData, streamError, isStreaming, startStream, stopStream };
};