import React from 'react';
import { useTransit } from '../../context/TransitContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  Cell 
} from 'recharts';
import { BarChart3, TrendingUp, Clock } from 'lucide-react';

export const AnalyticsDashboard = () => {
  const { analytics } = useTransit();

  const COLORS = ['#292928', '#c3f832', '#9333ea', '#2563eb', '#16a34a', '#dc2626'];

  return (
    <div className="space-y-6 font-sans text-[#292928]">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-[28px] border border-slate-200 shadow-sm space-y-1">
        <h2 className="text-xl font-black text-[#292928] flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-[#292928]" />
          <span>Coimbatore Overcrowding & Deployment Analytics</span>
        </h2>
        <p className="text-xs text-slate-500 font-medium">
          Historical overcrowding trends, bottleneck bus stops, and emergency dispatch SLA performance metrics.
        </p>
      </div>

      {/* SLA Performance Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {analytics.dispatchPerformance.map((item, idx) => (
          <div key={idx} className="p-4 rounded-3xl bg-white border border-slate-200 space-y-1 shadow-sm">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.metric}</span>
            <p className="text-xl font-black text-[#292928]">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Chart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Incidents by Bus Stop */}
        <div className="bg-white rounded-[28px] p-6 border border-slate-200 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-black text-[#292928] flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-red-600" />
              <span>Most Affected Bus Stops (Incident Count)</span>
            </h3>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.incidentsByStop} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="stop" stroke="#64748b" fontSize={11} interval={0} angle={-15} textAnchor="end" />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#292928', borderColor: '#292928', color: '#c3f832', borderRadius: '0.75rem' }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {analytics.incidentsByStop.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Hourly Peak Trend */}
        <div className="bg-white rounded-[28px] p-6 border border-slate-200 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-black text-[#292928] flex items-center space-x-2">
              <Clock className="w-4 h-4 text-[#292928]" />
              <span>Peak Overcrowding Hours & Wait Times</span>
            </h3>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.hourlyCrowdTrend} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="hour" stroke="#64748b" fontSize={10} interval={1} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#292928', borderColor: '#292928', color: '#c3f832', borderRadius: '0.75rem' }}
                />
                <Line type="monotone" dataKey="incidents" stroke="#292928" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 7 }} />
                <Line type="monotone" dataKey="avgWaitMin" stroke="#9333ea" strokeWidth={2} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};
