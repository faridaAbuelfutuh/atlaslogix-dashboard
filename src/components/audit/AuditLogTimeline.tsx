import React from 'react';
import type { AuditLogEntry } from '../../types/audit';
import Card from '../ui/Card';
import { formatDate } from '../../utils/dateFormatter';

interface AuditLogTimelineProps {
  logs: AuditLogEntry[];
  loading: boolean;
  error: string | null;
}

const AuditLogTimeline: React.FC<AuditLogTimelineProps> = ({ logs, loading, error }) => {
  if (loading) {
    return <Card className="p-4">Loading audit logs...</Card>;
  }

  if (error) {
    return <Card className="p-4 text-red-500">Error loading audit logs: {error}</Card>;
  }

  return (
    <Card className="p-4 shadow-md rounded-lg mt-8">
      <h3 className="text-lg font-semibold text-atlas-navy mb-4">Audit Log Timeline</h3>
      {logs.length > 0 ? (
        <ol className="relative border-l border-gray-200 dark:border-gray-700">
          {logs.map((log, index) => (
            <li key={log.id} className="mb-6 ml-4">
              <div className="absolute w-3 h-3 bg-blue-200 rounded-full mt-1.5 -left-1.5 border border-white dark:border-gray-900 dark:bg-blue-900"></div>
              <div className="flex items-center justify-between">
                <time className="mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">{formatDate(log.timestamp, 'yyyy-MM-dd HH:mm:ss')}</time>
                <span className="text-sm font-medium text-atlas-blue">{log.user_id}</span>
              </div>
              <h4 className="text-md font-semibold text-gray-900 dark:text-white mt-2">{log.action} for {log.entity} {log.entity_id}</h4>
              {log.details && Object.keys(log.details).length > 0 && (
                <p className="text-sm font-normal text-gray-500 dark:text-gray-400 mt-1">
                  Details: {JSON.stringify(log.details)}
                </p>
              )}
            </li>
          ))}
        </ol>
      ) : (
        <p className="text-sm text-gray-500">No audit logs available for this shipment.</p>
      )}
    </Card>
  );
};

export default AuditLogTimeline;