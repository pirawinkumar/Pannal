import React from 'react';
import { Joystick } from 'react-joystick-component';

interface Props {
  onMove: (x: number, y: number) => void;
  onStop: () => void;
}

export const MobileJoystick: React.FC<Props> = ({ onMove, onStop }) => {
  return (
    <div className="fixed bottom-8 right-8 z-50 opacity-80 hover:opacity-100 transition-opacity">
      <Joystick 
        size={120} 
        sticky={false} 
        baseColor="rgba(255, 255, 255, 0.2)" 
        stickColor="rgba(255, 255, 255, 0.8)"
        move={(e) => {
          if (e.x !== null && e.y !== null) {
            onMove(e.x, e.y);
          }
        }}
        stop={onStop}
      />
    </div>
  );
};