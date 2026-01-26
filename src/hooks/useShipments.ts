import { useState, useEffect } from 'react';
import type { Shipment } from '../types/shipment';
import { getShipments } from '../services/shipments';
import { useAuth } from './useAuth';

export const useShipments = () => {
  const { user } = useAuth();
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchShipments = async () => {
      console.log('Fetching shipments for tenant:',user);
      if (!user?.tenantId) {
        setError('Tenant ID not available.');
        setLoading(false);
        return;
      }
      try {
        const data = await getShipments(user.tenantId);
        setShipments(data);
      } catch (err) {
        setError('Failed to fetch shipments.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchShipments();
  }, [user?.tenantId]);

  return { shipments, loading, error };
};