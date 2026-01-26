import React, { useState } from 'react';
import { approveShipmentCompliance } from '../../services/compliance';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface ComplianceApprovalProps {
  shipmentId: string;
  onApprovalSuccess: () => void;
}

const ComplianceApproval: React.FC<ComplianceApprovalProps> = ({ shipmentId, onApprovalSuccess }) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const handleApprove = async () => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      await approveShipmentCompliance(shipmentId);
      setSuccess(true);
      onApprovalSuccess();
    } catch (err) {
      setError('Failed to approve compliance.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mt-6">
      <h3 className="text-h3 text-ink-text font-semibold mb-4">Compliance Approval</h3>
      {success && <p className="text-teal-accent mb-4">Compliance approved successfully!</p>}
      {error && <p className="text-red-500 mb-4">Error: {error}</p>}
      <Button onClick={handleApprove} disabled={loading || success}>
        {loading ? 'Approving...' : 'Approve Compliance'}
      </Button>
    </Card>
  );
};

export default ComplianceApproval;