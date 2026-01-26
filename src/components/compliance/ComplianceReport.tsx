import React from 'react';
import type { ComplianceReport } from '../../types/compliance';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

interface ComplianceReportProps {
  report: ComplianceReport;
}

const ComplianceReportComponent: React.FC<ComplianceReportProps> = ({ report }) => {
  return (
    <Card className="p-4 shadow-md rounded-lg">
      <h3 className="text-lg font-semibold text-atlas-navy mb-4">Compliance Report for Shipment: {report.shipmentId}</h3>
      <div className="mb-4">
        <p className="text-sm text-gray-600">Report Date: <span className="font-medium">{new Date(report.generatedAt).toLocaleDateString()}</span></p>
        <p className="text-sm text-gray-600">Status: <Badge variant={report.complianceStatus === 'compliant' ? 'success' : 'danger'}>{report.complianceStatus}</Badge></p>
        <p className="text-sm text-gray-600">Sensor Confidence: <span className="font-medium">{new Date(report.sensorConfidence).toLocaleDateString()}</span></p>

      </div>
    </Card>
  );
};

export default ComplianceReportComponent;
