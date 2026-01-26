import { apiClient } from './api';
import type { AuditLogEntry } from '../types/audit';

export const getAuditLogs = async (entity: string, entityId: string): Promise<AuditLogEntry[]> => {
 
  // Build the full target URL with query parameters
  const targetUrl = `https://nexus-atlaslogix-assessment.vast-soft.com/api/v1/audit-logs?entity=${entity}&entityId=${entityId}`;
  
  // Encode it for the CORS proxy
  const proxiedUrl = `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`;
  
  const response = await apiClient.get<{data: AuditLogEntry[]}>(proxiedUrl, {
    params: {
      entity,
      entityId,
    }, 
  });
  console.log('Audit logs response:', response.data.data);
  return response.data.data;
};