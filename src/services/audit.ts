import { apiClient } from './api';
import type { AuditLogEntry } from '../types/audit';

export const getAuditLogs = async (entity: string, entityId: string): Promise<AuditLogEntry[]> => {
  const response = await apiClient.get<AuditLogEntry[]>(`/audit-logs`, {
    params: {
      entity,
      entityId,
    }, 
  });
  console.log('Audit logs response:', response.data);
  return response.data;
};