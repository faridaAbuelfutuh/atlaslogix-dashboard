import React from 'react';
import { useLiveSensorStream } from '../../hooks/useSensorStream';
import Card from '../ui/Card';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';

const LiveSensorStream: React.FC = () => {
  const { liveSensorData, streamError, isStreaming, startStream, stopStream } = useLiveSensorStream();

  return (
    <Card className="p-4 shadow-md rounded-lg mt-8">
      <h3 className="text-h3 text-deep-blue mb-4">Live Sensor Stream</h3>

      <div className="flex space-x-4 mb-4">
        <Button onClick={startStream} disabled={isStreaming} variant="primary">
          Start Stream
        </Button>
        <Button onClick={stopStream} disabled={!isStreaming} variant="secondary">
          Stop Stream
        </Button>
      </div>

      {isStreaming && !liveSensorData && <LoadingSpinner />} 
      {streamError && <p className="text-red-500">Error: {streamError}</p>}

      {liveSensorData ? (
        <div className="bg-gray-100 p-3 rounded mt-4">
          <p className="text-body-sm text-muted-text"><strong>Shipment ID:</strong> {liveSensorData.shipment_id}</p>
          <p className="text-body-sm text-muted-text"><strong>Confidence:</strong> {liveSensorData.confidence}</p>
          <p className="text-body-sm text-muted-text"><strong>Timestamp:</strong> {new Date(liveSensorData.timestamp).toLocaleTimeString()}</p>
        </div>
      ) : (
        <p className="text-body-sm text-muted-text">{!isStreaming && "Stream stopped. Click 'Start Stream' to begin."} {isStreaming && !streamError && "Waiting for live sensor data..."}</p>
      )}
    </Card>
  );
};

export default LiveSensorStream;
