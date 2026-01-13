
import React from 'react';
import { Weights } from '../types';

interface Props {
  weights: Weights;
}

const NeuronDiagram: React.FC<Props> = ({ weights }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 flex flex-col items-center">
      <h3 className="text-lg font-bold text-slate-700 mb-6">Neuron Architecture</h3>
      
      <div className="relative w-full max-w-md h-64 flex justify-between items-center">
        {/* Inputs */}
        <div className="flex flex-col gap-12 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center border-2 border-orange-500 font-bold text-orange-700 shadow-sm">CA</div>
            <div className="text-xs font-medium text-slate-500">Classes<br/>Attended</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center border-2 border-green-500 font-bold text-green-700 shadow-sm">HW</div>
            <div className="text-xs font-medium text-slate-500">Homework<br/>Done</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center border-2 border-blue-500 font-bold text-blue-700 shadow-sm">BW</div>
            <div className="text-xs font-medium text-slate-500">Bias<br/>Weight</div>
          </div>
        </div>

        {/* Connections/Weights */}
        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          <line x1="40" y1="52" x2="220" y2="128" stroke="#f97316" strokeWidth="2" strokeDasharray="4" />
          <line x1="40" y1="128" x2="220" y2="128" stroke="#22c55e" strokeWidth="2" strokeDasharray="4" />
          <line x1="40" y1="204" x2="220" y2="128" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4" />
          
          {/* Weight Labels */}
          <rect x="90" y="70" width="50" height="20" rx="4" fill="white" stroke="#f97316" strokeWidth="1" />
          <text x="115" y="84" textAnchor="middle" fontSize="10" fill="#c2410c" fontWeight="bold">{weights.ca_w.toFixed(3)}</text>
          
          <rect x="90" y="118" width="50" height="20" rx="4" fill="white" stroke="#22c55e" strokeWidth="1" />
          <text x="115" y="132" textAnchor="middle" fontSize="10" fill="#15803d" fontWeight="bold">{weights.hw_w.toFixed(3)}</text>
          
          <rect x="90" y="165" width="50" height="20" rx="4" fill="white" stroke="#3b82f6" strokeWidth="1" />
          <text x="115" y="179" textAnchor="middle" fontSize="10" fill="#1d4ed8" fontWeight="bold">{weights.bw.toFixed(3)}</text>
        </svg>

        {/* Summation Node */}
        <div className="z-10 flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-slate-100 border-4 border-slate-400 flex items-center justify-center shadow-inner relative">
            <span className="text-2xl font-black text-slate-600">Σ</span>
            <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white text-[10px] px-2 py-1 rounded-full font-bold">Summing</div>
          </div>
        </div>

        {/* Output */}
        <div className="z-10">
          <div className="w-12 h-12 rounded-lg bg-indigo-100 border-2 border-indigo-600 flex items-center justify-center font-bold text-indigo-700 shadow-md">
            Out
          </div>
          <div className="text-center text-[10px] mt-1 font-bold text-indigo-600">Prediction</div>
        </div>
      </div>

      <div className="mt-4 p-3 bg-slate-50 rounded border border-slate-200 w-full font-mono text-xs text-center text-slate-600">
        (CA × {weights.ca_w}) + (HW × {weights.hw_w}) + {weights.bw}
      </div>
    </div>
  );
};

export default NeuronDiagram;
