import React from 'react';
import LiveSensorStream from '../components/sensor/LiveSensorStream';

const LiveStreamPage: React.FC = () => {
  return (
    <div className="p-6">
      <LiveSensorStream />
    </div>
  );
};

export default LiveStreamPage;
