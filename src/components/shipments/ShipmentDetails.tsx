import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import type { Shipment } from '../../types/shipment';
import { getShipmentDetails } from '../../services/shipments';
import Card from '../ui/Card';
import LoadingSpinner from '../ui/LoadingSpinner';
import ShipmentStatusBadge from './ShipmentStatusBadge';
import { formatDate } from '../../utils/dateFormatter';
import { useSensorData } from '../../hooks/useSensorStream';
import SensorDataPanel from '../sensor/SensorDataPanel';
import ComplianceApproval from '../compliance/ComplianceApproval';
import ComplianceReportComponent from '../compliance/ComplianceReport';
import { getComplianceReport } from '../../services/compliance';
import type { ComplianceReport } from '../../types/compliance';
import { getAuditLogs } from '../../services/audit';
import type { AuditLogEntry } from '../../types/audit';
import AuditLogTimeline from '../audit/AuditLogTimeline';

const ShipmentDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [complianceReport, setComplianceReport] = useState<ComplianceReport | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [reportLoading, setReportLoading] = useState<boolean>(true);
  const [auditLogsLoading, setAuditLogsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [auditLogsError, setAuditLogsError] = useState<string | null>(null);

  const { sensorData, loading: sensorLoading, error: sensorError } = useSensorData(id);

  const fetchShipment = useCallback(async () => {
    console.log('Fetching shipment details for ID:', id);
    if (!id) {
      setError('Shipment ID is missing.');
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const data = await getShipmentDetails(id);
      setShipment(data);
    } catch (err: any) {
      if (err.response && err.response.status === 409) {
        setError('Shipment is locked and cannot be modified.');
      } else {
        setError('Failed to fetch shipment details.');
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const fetchComplianceReport = useCallback(async () => {
    if (!id) {
      setReportLoading(false);
      return;
    }
    try {
      setReportLoading(true);
      const reportData = await getComplianceReport(id);
      setComplianceReport(reportData);
    } catch (err) {
      console.error('Failed to fetch compliance report:', err);
      setComplianceReport(null);
    } finally {
      setReportLoading(false);
    }
  }, [id]);

  const fetchAuditLogs = useCallback(async () => {
    if (!id) {
      setAuditLogsLoading(false);
      return;
    }
    try {
      setAuditLogsLoading(true);
      setAuditLogsError(null);
      const logs = await getAuditLogs('shipment', id);
      setAuditLogs(logs);
    } catch (err) {
      console.error('Failed to fetch audit logs:', err);
      setAuditLogsError('Failed to load audit logs.');
      setAuditLogs([]);
    } finally {
      setAuditLogsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchShipment();
    fetchComplianceReport();
    fetchAuditLogs();
  }, [fetchShipment, fetchComplianceReport, fetchAuditLogs]);

  const handleApprovalSuccess = () => {
    fetchShipment();
    fetchComplianceReport();
    fetchAuditLogs();
  };

  if (loading || sensorLoading || reportLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <p className="text-red-500">Error: {error}</p>;
  }

  if (!shipment) {
    return <p>No shipment details found.</p>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <Card className="mt-8">
        <h2 className="text-h2 text-ink-text font-semibold mb-4">Shipment Details: {shipment.shipmentId}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-body-base text-muted-text">
          <p><strong className="text-label-base">Warehouse:</strong> {shipment.warehouse}</p>
          <p className="flex items-center">
            <strong className="text-label-base">Status:</strong> <ShipmentStatusBadge status={shipment.status} className="ml-2" />
          </p>
          <p>
            <strong className="text-label-base">Last Updated:</strong> {formatDate(shipment.last_updated)}
          </p>
          <p className="flex items-center">
            <strong className="text-label-base">Compliance Status:</strong> <ShipmentStatusBadge status={shipment.compliance_status} className="ml-2" />
          </p>
          {shipment.approved_by && (
            <p><strong className="text-label-base">Approved By:</strong> {shipment.approved_by}</p>
          )}
          {shipment.locked_at && (
            <p><strong className="text-label-base">Locked At:</strong> {formatDate(shipment.locked_at)}</p>
          )}
        </div>
      </Card>
      {shipment.compliance_status === 'PENDING' && (
        <ComplianceApproval shipmentId={shipment.shipmentId} onApprovalSuccess={handleApprovalSuccess} className="mt-8"/>
      )}
      <SensorDataPanel sensorData={sensorData} loading={sensorLoading} error={sensorError} className="mt-8"/>

      {complianceReport && (
        <div className="mt-8">
          <ComplianceReportComponent report={complianceReport} />
        </div>
      )}

      <AuditLogTimeline logs={auditLogs} loading={auditLogsLoading} error={auditLogsError} className="mt-8"/>
    </div>
  );
};

export default ShipmentDetails;