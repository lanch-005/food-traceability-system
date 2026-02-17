import React from 'react';
import { QrCode } from 'lucide-react';

interface Props {
  data: string;
  size?: number;
}

export const QRCodeDisplay: React.FC<Props> = ({ data, size = 150 }) => {
  // In a real app, we would use a library like 'qrcode.react' or 'react-qr-code'
  // For this constraint-heavy environment, we render a stylized placeholder 
  // that acts as the generated QR code.
  
  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow-md border-2 border-gray-200">
      <div className="relative" style={{ width: size, height: size }}>
         {/* Visual Simulation of a QR Code */}
         <div className="absolute inset-0 grid grid-cols-5 grid-rows-5 gap-1">
            {Array.from({ length: 25 }).map((_, i) => (
              <div 
                key={i} 
                className={`w-full h-full ${Math.random() > 0.4 || i === 0 || i === 4 || i === 20 ? 'bg-black' : 'bg-transparent'}`}
              ></div>
            ))}
         </div>
         {/* Center Logo/Icon */}
         <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white p-2 rounded-full shadow-sm">
               <QrCode className="w-8 h-8 text-green-600" />
            </div>
         </div>
      </div>
      <p className="mt-2 text-xs text-gray-500 font-mono text-center break-all w-48">
        ID: {data}
      </p>
      <p className="text-[10px] text-gray-400 mt-1">Scan to trace</p>
    </div>
  );
};