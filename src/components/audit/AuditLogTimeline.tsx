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
   if (logs.length === 0) {
    return (
     <Card className="p-4 shadow-md rounded-lg mt-8">
      <h3 className="text-lg font-semibold text-atlas-navy mb-4">Audit Log Timeline</h3>
        <p className="text-sm text-gray-500">No audit logs available for this shipment.</p>
  </Card>
  );
}

console.log('Audit Logs:', logs);
  return (
    <Card className="p-4 shadow-md rounded-lg mt-8">
      <h3 className="text-lg font-semibold text-atlas-navy mb-4">Audit Log Timeline</h3>
      
       <ol className="relative border-l border-gray-200 dark:border-gray-700">
  {logs.map((log, index) => (
    <li key={`${log.entity_id}-${index}`} className="mb-6 ml-4">
      <div className="absolute w-3 h-3 bg-blue-200 rounded-full mt-1.5 -left-1.5 border border-white dark:border-gray-900 dark:bg-blue-900"></div>
      
      {/* Timestamp and User */}
      <div className="flex items-center justify-between mb-1">
        <time className="text-sm text-gray-500 dark:text-gray-400">
          {formatDate(log.timestamp, 'MMM dd, yyyy HH:mm')}
        </time>
        <span className="text-sm font-medium text-atlas-blue">
          {log.changed_by}
        </span>
      </div>

      {/* Change Description */}
      <div className="mt-2">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          Updated <span className="font-semibold text-gray-900 dark:text-white">{log.field}</span> in {log.entity} #{log.entity_id}
        </p>
        
        {/* Before → After */}
        <div className="text-sm flex items-center gap-2 flex-wrap">
          <span className="text-red-600 dark:text-red-400 line-through">
            {log.before || '(empty)'}
          </span>
          <span className="text-gray-400">→</span>
          <span className="text-green-600 dark:text-green-400 font-medium">
            {log.after || '(empty)'}
          </span>
        </div>
      </div>
    </li>
  ))}
</ol>
    
    </Card>
  );
};

export default AuditLogTimeline;