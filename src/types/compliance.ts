export interface ComplianceReport {
  shipmentId: string;
  // report_date: string;
  complianceStatus: 'compliant' | 'non_compliant';
  sensorConfidence: 'high' | 'medium' | 'low';
  generatedAt: string;
  // summary: string;
  // details: Array<{
  //   check: string;
  //   result: 'pass' | 'fail';
  //   notes?: string;
  // }>;
}
