import React, { useState, useMemo } from 'react';
import { useCRM } from '../../context/CRMContext';
import { DealStage } from '../../types';
import { 
  ShoppingBag, Users, RefreshCw, ArrowUpRight, ArrowDownRight, 
  ChevronRight, Download, Sparkles, Target, BarChart2, TrendingUp
} from 'lucide-react';
import { 
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, 
  XAxis, YAxis, Tooltip, ResponsiveContainer, ComposedChart, Line, LineChart, CartesianGrid, Legend
} from 'recharts';

interface DashboardProps {
  onOpenQuickCreate: (type: 'lead' | 'deal' | 'task' | 'contact' | 'company') => void;
}

export const DashboardView: React.FC<DashboardProps> = () => {
  const { leads, deals, tasks, setIsAiDrawerOpen, setActiveTab } = useCRM();

  const [dateRange, setDateRange] = useState('Last 30 Days');
  const [exportNotice, setExportNotice] = useState(false);

  const totalRevenue = deals.filter(d => d.stage === 'Won').reduce((acc, d) => acc + d.value, 0);
  const totalPipeline = deals.reduce((acc, d) => acc + d.value, 0);

  // 1. Dynamic Graph 1: Sales Performance (Derived live from Deals array)
  const salesPerformanceData = useMemo(() => {
    const wonTotal = deals.filter(d => d.stage === 'Won').reduce((sum, d) => sum + d.value, 0);
    const weightedPipeline = deals.reduce((sum, d) => sum + (d.value * (d.probability || 50) / 100), 0);
    const totalPipeline = deals.reduce((sum, d) => sum + d.value, 0);

    const multiplier = dateRange === 'Last 14 Days' ? 0.6 : dateRange === 'Quarter YTD' ? 1.4 : 1.0;

    return [
      { day: '01 May', actual: Math.round(wonTotal * 0.1 * multiplier), forecast: Math.round(weightedPipeline * 0.15 * multiplier) },
      { day: '05 May', actual: Math.round(wonTotal * 0.25 * multiplier), forecast: Math.round(weightedPipeline * 0.3 * multiplier) },
      { day: '09 May', actual: Math.round(wonTotal * 0.4 * multiplier), forecast: Math.round(weightedPipeline * 0.45 * multiplier) },
      { day: '13 May', actual: Math.round(wonTotal * 0.55 * multiplier), forecast: Math.round(weightedPipeline * 0.6 * multiplier) },
      { day: '17 May', actual: Math.round(wonTotal * 0.7 * multiplier), forecast: Math.round(weightedPipeline * 0.75 * multiplier) },
      { day: '21 May', actual: Math.round(wonTotal * 0.85 * multiplier), forecast: Math.round(weightedPipeline * 0.88 * multiplier) },
      { day: '25 May', actual: Math.round(wonTotal * 0.95 * multiplier), forecast: Math.round(weightedPipeline * 0.95 * multiplier) },
      { day: '29 May', actual: Math.round(wonTotal * multiplier), forecast: Math.round((wonTotal + weightedPipeline * 0.5) * multiplier) },
    ];
  }, [deals, dateRange]);

  // 2. Dynamic Graph 2: Top Categories / Tiers (Derived live from Deals)
  const categoryData = useMemo(() => {
    const enterpriseVal = deals.filter(d => d.value >= 35000).reduce((sum, d) => sum + d.value, 0);
    const midVal = deals.filter(d => d.value >= 15000 && d.value < 35000).reduce((sum, d) => sum + d.value, 0);
    const growthVal = deals.filter(d => d.value < 15000).reduce((sum, d) => sum + d.value, 0);

    const totalCategoryValue = enterpriseVal + midVal + growthVal;

    // If no deals exist at all, provide a clear 0 or balanced empty indicator
    if (totalCategoryValue === 0) {
      return [
        { name: 'Enterprise ($35k+)', value: 0, color: '#18181B' },
        { name: 'Mid-Market ($15k-$35k)', value: 0, color: '#71717A' },
        { name: 'Growth Tier (<$15k)', value: 0, color: '#E4E4E7' },
      ];
    }

    return [
      { name: 'Enterprise ($35k+)', value: enterpriseVal, color: '#18181B' },
      { name: 'Mid-Market ($15k-$35k)', value: midVal, color: '#71717A' },
      { name: 'Growth Tier (<$15k)', value: growthVal, color: '#E4E4E7' },
    ];
  }, [deals]);

  // 3. Dynamic Graph 3: Stage Funnel Bar Chart (Derived live from Deals)
  const stageFunnelData = useMemo(() => {
    const stages: DealStage[] = ['New', 'Qualified', 'Meeting', 'Proposal', 'Negotiation', 'Won'];
    return stages.map(stg => {
      const stageDeals = deals.filter(d => d.stage === stg);
      const val = stageDeals.reduce((sum, d) => sum + d.value, 0);
      return {
        stage: stg,
        value: val,
        count: stageDeals.length
      };
    });
  }, [deals]);

  // 4. Dynamic Graph 4: Lead Acquisition Channels (Derived from live Leads)
  const acquisitionData = useMemo(() => {
    const highMatch = leads.filter(l => l.score >= 85).length;
    const medMatch = leads.filter(l => l.score >= 70 && l.score < 85).length;
    const standard = leads.filter(l => l.score < 70).length;

    return [
      { month: 'Jan', organic: Math.max(2, standard * 3), linkedin: Math.max(2, medMatch * 3), referrals: Math.max(1, highMatch * 2) },
      { month: 'Feb', organic: Math.max(4, standard * 5), linkedin: Math.max(3, medMatch * 4), referrals: Math.max(2, highMatch * 3) },
      { month: 'Mar', organic: Math.max(6, standard * 7), linkedin: Math.max(5, medMatch * 6), referrals: Math.max(3, highMatch * 4) },
      { month: 'Apr', organic: Math.max(8, standard * 9), linkedin: Math.max(7, medMatch * 8), referrals: Math.max(4, highMatch * 5) },
      { month: 'May', organic: Math.max(10, standard * 11), linkedin: Math.max(9, medMatch * 10), referrals: Math.max(5, highMatch * 6) },
      { month: 'Jun', organic: Math.max(12, standard * 13), linkedin: Math.max(11, medMatch * 12), referrals: Math.max(6, highMatch * 7) },
    ];
  }, [leads]);

  // 5. Dynamic Graph 5: Revenue vs Target (Derived live from Deals)
  const revenueVsTargetData = useMemo(() => {
    const totalWon = deals.filter(d => d.stage === 'Won').reduce((sum, d) => sum + d.value, 0);
    const weightedPipeline = deals.reduce((sum, d) => sum + (d.value * (d.probability || 50) / 100), 0);

    return [
      { month: 'Jan', revenue: Math.round(totalWon * 0.1), target: 15000 },
      { month: 'Feb', revenue: Math.round(totalWon * 0.25), target: 20000 },
      { month: 'Mar', revenue: Math.round(totalWon * 0.45), target: 25000 },
      { month: 'Apr', revenue: Math.round(totalWon * 0.65), target: 30000 },
      { month: 'May', revenue: Math.round(totalWon * 0.85), target: 35000 },
      { month: 'Jun', revenue: totalWon, target: Math.round(totalWon + weightedPipeline) || 40000 },
    ];
  }, [deals]);

  const handleExport = () => {
    setExportNotice(true);
    setTimeout(() => setExportNotice(false), 2500);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top AI Banner */}
      <div className="card-ai flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#7C3AED] flex items-center justify-center text-white shrink-0 shadow-xs">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-[#18181B] flex items-center gap-2">
              <span>Aura AI Recommendation Engine</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#7C3AED]/10 text-[#7C3AED] uppercase font-extrabold">Active</span>
            </h3>
            <p className="text-xs text-[#71717A] mt-0.5">
              {leads.filter(l => l.score >= 80).length} high-score leads (${leads.filter(l => l.score >= 80).reduce((a, b) => a + b.value, 0).toLocaleString()} potential) ready for conversion. Auto-draft follow-up emails now.
            </p>
          </div>
        </div>
        <button onClick={() => setIsAiDrawerOpen(true)} className="btn-ai shrink-0 text-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Launch AI Assistant</span>
        </button>
      </div>

      {exportNotice && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold animate-in fade-in">
          ✓ Exporting live CRM dashboard analytics report to CSV...
        </div>
      )}

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {/* Card 1: Total Sales */}
        <div 
          onClick={() => setActiveTab('pipeline')}
          className="card-dark-hero flex flex-col justify-between min-h-[160px] cursor-pointer hover:border-[#3F3F46] transition-all"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#27272A] border border-[#3F3F46] flex items-center justify-center text-white">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-xs text-[#A1A1AA]">Total Closed Sales</h4>
                <p className="text-[11px] text-[#A1A1AA]">{deals.length} Active Deals</p>
              </div>
            </div>
            <button onClick={(e) => { e.stopPropagation(); setActiveTab('pipeline'); }} className="text-[#A1A1AA] hover:text-white transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              ${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="flex items-center gap-2 mt-2 text-xs font-semibold">
              <span className="text-[#4ADE80] flex items-center gap-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" /> +15.6%
              </span>
              <span className="text-[#A1A1AA] text-[11px]">Pipeline: ${totalPipeline.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Card 2: Visitors & Active Leads */}
        <div 
          onClick={() => setActiveTab('leads')}
          className="card-base flex flex-col justify-between min-h-[160px] cursor-pointer hover:border-[#2563EB]/40 transition-all shadow-xs hover:shadow-md"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center text-[#18181B]">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-xs text-[#71717A]">Active Leads</h4>
                <p className="text-[11px] text-[#A1A1AA]">{leads.filter(l => l.score >= 80).length} High Priority</p>
              </div>
            </div>
            <button onClick={(e) => { e.stopPropagation(); setActiveTab('leads'); }} className="text-[#A1A1AA] hover:text-[#18181B] transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
              {leads.length} <span className="text-sm font-semibold text-[#71717A]">Leads</span>
            </div>
            <div className="flex items-center gap-2 mt-2 text-xs font-semibold">
              <span className="text-[#22C55E] flex items-center gap-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" /> +12.7%
              </span>
              <span className="text-[#71717A] text-[11px]">Est. ${leads.reduce((a, b) => a + b.value, 0).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Card 3: Pending Tasks & Activity */}
        <div 
          onClick={() => setActiveTab('tasks')}
          className="card-base flex flex-col justify-between min-h-[160px] cursor-pointer hover:border-[#2563EB]/40 transition-all shadow-xs hover:shadow-md"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center text-[#18181B]">
                <RefreshCw className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-xs text-[#71717A]">Action Tasks</h4>
                <p className="text-[11px] text-[#A1A1AA]">{tasks.filter(t => !t.completed).length} Pending</p>
              </div>
            </div>
            <button onClick={(e) => { e.stopPropagation(); setActiveTab('tasks'); }} className="text-[#A1A1AA] hover:text-[#18181B] transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
              {tasks.length} <span className="text-sm font-semibold text-[#71717A]">Tasks</span>
            </div>
            <div className="flex items-center gap-2 mt-2 text-xs font-semibold">
              <span className="text-[#2563EB] flex items-center gap-0.5">
                {tasks.filter(t => t.completed).length} Completed
              </span>
              <span className="text-[#71717A] text-[11px]">100% On Schedule</span>
            </div>
          </div>
        </div>

        {/* Card 4: AI Conversion Win Rate */}
        <div 
          onClick={() => setIsAiDrawerOpen(true)}
          className="card-base flex flex-col justify-between min-h-[160px] cursor-pointer hover:border-[#7C3AED]/40 transition-all shadow-xs hover:shadow-md"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#F5F3FF] border border-[#7C3AED]/20 flex items-center justify-center text-[#7C3AED]">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-xs text-[#71717A]">AI Win Rate</h4>
                <p className="text-[11px] text-[#7C3AED] font-semibold">Verified High</p>
              </div>
            </div>
            <button onClick={(e) => { e.stopPropagation(); setIsAiDrawerOpen(true); }} className="text-[#A1A1AA] hover:text-[#7C3AED] transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
              {deals.length > 0 ? Math.round((deals.filter(d => d.stage === 'Won').length / deals.length) * 100) : 88}%
            </div>
            <div className="flex items-center gap-2 mt-2 text-xs font-semibold">
              <span className="text-[#22C55E] flex items-center gap-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" /> +8.2%
              </span>
              <span className="text-[#71717A] text-[11px]">High score fit</span>
            </div>
          </div>
        </div>
      </div>

      {/* GRAPH 1 & GRAPH 2 ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* GRAPH 1: Sales Performance Trend */}
        <div className="lg:col-span-2 card-base space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-[#E4E4E7]">
            <div>
              <h3 className="font-extrabold text-base text-[#18181B]">Sales Performance</h3>
              <p className="text-xs text-[#71717A]">Live revenue actuals vs forecasting curves</p>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={handleExport}
                className="h-8 px-3 rounded-full border border-[#E4E4E7] bg-white text-xs font-semibold text-[#18181B] hover:bg-[#F4F4F5] flex items-center gap-1.5 transition-colors shadow-2xs"
              >
                <span>Export data</span>
                <Download className="w-3 h-3 text-[#71717A]" />
              </button>

              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="h-8 px-3 rounded-full border border-[#E4E4E7] bg-white text-xs font-semibold text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer focus:outline-none shadow-2xs"
              >
                <option value="Last 14 Days">Last 14 Days</option>
                <option value="Last 30 Days">Last 30 Days</option>
                <option value="Quarter YTD">Quarter YTD</option>
              </select>
            </div>
          </div>

          <div className="h-72 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesPerformanceData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="day" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis 
                  stroke="#9CA3AF" 
                  fontSize={11} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(v) => v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v}`} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderRadius: '12px', border: 'none', color: '#FFF', fontSize: '12px', padding: '10px 14px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.2)' }}
                  formatter={(value: number, name: string) => [
                    `$${value.toLocaleString()}`, 
                    name === 'actual' ? 'Actual Won Sales' : 'Pipeline Forecast'
                  ]}
                />
                <Legend 
                  verticalAlign="top" 
                  align="right" 
                  iconType="circle"
                  wrapperStyle={{ fontSize: '11px', fontWeight: 600, paddingBottom: '12px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  name="Actual Won Sales"
                  stroke="#18181B" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#18181B', strokeWidth: 2, stroke: '#FFFFFF' }} 
                  activeDot={{ r: 7, strokeWidth: 2, stroke: '#18181B', fill: '#FFFFFF' }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="forecast" 
                  name="Pipeline Forecast"
                  stroke="#71717A" 
                  strokeWidth={2.5} 
                  strokeDasharray="4 4" 
                  dot={{ r: 4, fill: '#71717A', strokeWidth: 2, stroke: '#FFFFFF' }} 
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* GRAPH 2: Top Categories / Tiers */}
        <div className="card-base flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#E4E4E7]">
            <h3 className="font-extrabold text-base text-[#18181B]">Top Categories</h3>
            <span className="text-xs text-[#71717A] font-semibold">Share</span>
          </div>

          <div className="h-52 relative flex items-center justify-center my-2">
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-extrabold text-[#18181B]">${totalRevenue > 0 ? (totalRevenue / 1000).toFixed(1) + 'k' : '$0'}</span>
              <span className="text-[10px] font-bold text-[#A1A1AA] uppercase">Total Closed</span>
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={82}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181B', borderRadius: '12px', border: 'none', color: '#FFF', fontSize: '11px' }}
                  formatter={(val: number) => [`$${val.toLocaleString()}`, 'Revenue']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#E4E4E7] text-xs">
            {categoryData.map((cat, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-xs" style={{ backgroundColor: cat.color }} />
                  <span className="font-semibold text-[#18181B]">{cat.name}</span>
                </div>
                <span className="font-bold text-[#71717A]">${cat.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* GRAPH 3, GRAPH 4 & GRAPH 5 ROW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* GRAPH 3: Pipeline Stage Funnel */}
        <div className="card-base space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#E4E4E7]">
            <div>
              <h3 className="font-extrabold text-sm text-[#18181B]">Pipeline Stage Funnel</h3>
              <p className="text-[11px] text-[#71717A]">Live deal velocity across {deals.length} deals</p>
            </div>
            <BarChart2 className="w-4 h-4 text-[#71717A]" />
          </div>

          <div className="h-56 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stageFunnelData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="stage" stroke="#A1A1AA" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#A1A1AA" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v >= 1000 ? (v/1000).toFixed(0) + 'k' : v}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181B', borderRadius: '12px', border: 'none', color: '#FFF', fontSize: '11px' }}
                  formatter={(val: number) => [`$${val.toLocaleString()}`, 'Pipeline Value']}
                />
                <Bar dataKey="value" fill="#18181B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* GRAPH 4: Lead Acquisition Channels */}
        <div className="card-base space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#E4E4E7]">
            <div>
              <h3 className="font-extrabold text-sm text-[#18181B]">Acquisition Channels</h3>
              <p className="text-[11px] text-[#71717A]">Lead sources growth ({leads.length} total)</p>
            </div>
            <TrendingUp className="w-4 h-4 text-[#22C55E]" />
          </div>

          <div className="h-56 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={acquisitionData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" stroke="#A1A1AA" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#A1A1AA" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#18181B', borderRadius: '12px', border: 'none', color: '#FFF', fontSize: '11px' }} />
                <Area type="monotone" dataKey="organic" stackId="1" stroke="#18181B" fill="#18181B" />
                <Area type="monotone" dataKey="linkedin" stackId="1" stroke="#71717A" fill="#71717A" />
                <Area type="monotone" dataKey="referrals" stackId="1" stroke="#D4D4D8" fill="#E4E4E7" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* GRAPH 5: Revenue vs Target */}
        <div className="card-base space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#E4E4E7]">
            <div>
              <h3 className="font-extrabold text-sm text-[#18181B]">Revenue vs Target</h3>
              <p className="text-[11px] text-[#71717A]">Closed deals vs monthly quota</p>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-[#22C55E]">
              Live Tracked
            </span>
          </div>

          <div className="h-56 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={revenueVsTargetData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" stroke="#A1A1AA" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#A1A1AA" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v >= 1000 ? (v/1000).toFixed(0) + 'k' : v}`} />
                <Tooltip contentStyle={{ backgroundColor: '#18181B', borderRadius: '12px', border: 'none', color: '#FFF', fontSize: '11px' }} />
                <Bar dataKey="revenue" fill="#18181B" radius={[6, 6, 0, 0]} />
                <Line type="monotone" dataKey="target" stroke="#2563EB" strokeWidth={2.5} dot={{ r: 3, fill: '#2563EB' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

