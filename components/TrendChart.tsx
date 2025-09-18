import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { TrendDataPoint } from '../types';

const TrendChart: React.FC<{ data: TrendDataPoint[] }> = ({ data }) => {
  if (data.length < 2) {
    return (
      <div className="flex items-center justify-center h-64 bg-slate-800/50 rounded-lg text-slate-400">
        <p>Analyze at least twice to see your emotional trend.</p>
      </div>
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: -10,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
          <XAxis dataKey="name" tick={{ fill: '#94a3b8' }} />
          <YAxis domain={[0, 100]} tick={{ fill: '#94a3b8' }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1e293b', 
              borderColor: '#334155',
              color: '#cbd5e1' 
            }}
          />
          <Legend wrapperStyle={{color: '#cbd5e1'}}/>
          <Line type="monotone" dataKey="intensity" stroke="#38bdf8" activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendChart;
