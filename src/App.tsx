import React, { useState } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  Book, 
  Users, 
  Layout, 
  Cpu, 
  Box, 
  Building, 
  Settings, 
  BarChart2, 
  ChevronRight, 
  ChevronDown,
  Search,
  RotateCw,
  Trash2,
  Plus,
  MoreHorizontal,
  Eye,
  Activity,
  Home,
  Grid,
  Filter,
  Columns,
  Copy,
  Clock,
  CheckCircle2,
  ListFilter,
  ExternalLink,
  Calendar,
  Check,
  Gem,
  ChevronLeft,
  ChevronsLeft,
  ChevronsRight,
  X,
  Code,
  Share2,
  Maximize2,
  Minimize2,
  MessageSquare,
  Zap,
  Box as BoxIcon,
  Link2,
  Play,
  HelpCircle,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Date Picker Helpers ---
const DAYS = ['日', '一', '二', '三', '四', '五', '六'];
const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

const TimePickerColumn: React.FC<{ 
  total: number, 
  selected: number, 
  onSelect: (val: number) => void 
}> = ({ total, selected, onSelect }) => {
  return (
    <div className="flex flex-col h-48 overflow-y-auto no-scrollbar border-r border-gray-100 last:border-0 w-12 text-center">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          className={`py-1 text-[12px] transition-colors hover:bg-[#F5F7FA] 
            ${selected === i ? 'bg-[#E6F4FF] text-[#1677FF] font-medium' : 'text-gray-500'}
          `}
        >
          {i.toString().padStart(2, '0')}
        </button>
      ))}
    </div>
  );
};

const CalendarPanel: React.FC<{
  year: number;
  month: number;
  selectedDate: string;
  onSelect: (date: string) => void;
}> = ({ year, month, selectedDate, onSelect }) => {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const days = [];

  // Padding for previous month
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  return (
    <div className="p-3 w-[260px]">
      <div className="grid grid-cols-7 mb-2 text-center">
        {DAYS.map(d => <div key={d} className="text-[12px] text-gray-400 py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-y-1">
        {days.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} />;
          const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
          const isSelected = selectedDate === dateStr;
          return (
            <button
              key={i}
              onClick={() => onSelect(dateStr)}
              className={`text-[12px] py-1.5 rounded transition-all
                ${isSelected ? 'bg-[#1677FF] text-white' : 'text-gray-600 hover:bg-[#F5F7FA]'}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const EmptyState: React.FC<{ label?: string }> = ({ label = "当前无数据上报，请修改时间范围。" }) => (
  <div className="flex flex-col items-center justify-center py-10 h-full">
    <div className="relative mb-6">
      <div className="w-48 h-32 relative flex items-center justify-center">
        {/* Simplified Sketchy Empty State Illustration */}
        <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-80">
          {/* Ground shadow */}
          <path d="M40 105C40 102 160 102 160 105C160 108 40 108 40 105Z" fill="#F0F2F5" />
          
          {/* Character - Leaning over */}
          <g stroke="#D1D5DB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M95 45C95 45 85 42 75 48C65 54 62 65 62 75" /> {/* Back/Neck */}
            <circle cx="102" cy="40" r="8" fill="white" stroke="#93C5FD" strokeWidth="2" /> {/* Head */}
            <path d="M102 48V60" stroke="#93C5FD" /> {/* Neck bit */}
            <path d="M62 75L75 95H125L138 75" /> {/* Legs/Body sitting */}
            <path d="M102 48L120 70" /> {/* Arm reaching */}
            <path d="M102 48L85 65" /> {/* Second arm */}
          </g>

          {/* Box */}
          <g transform="translate(105, 75)" stroke="#94A3B8" strokeWidth="1.5">
            <path d="M0 0L20 10L40 0V20L20 30L0 20V0Z" fill="white" />
            <path d="M0 0L20 -10L40 0" />
            <path d="M20 -10V10" />
          </g>

          {/* Abstract floating shapes */}
          <circle cx="45" cy="35" r="3" fill="#E0E7FF" />
          <circle cx="155" cy="55" r="4" fill="#EEF2FF" />
          <path d="M165 25L170 30M170 25L165 30" stroke="#E5E7EB" strokeWidth="1.5" />

          {/* Question Mark Bubble */}
          <g transform="translate(115, 15)">
            <path d="M0 10C0 4.5 4.5 0 10 0H20C25.5 0 30 4.5 30 10V15C30 20.5 25.5 25 20 25H10L0 35V10Z" fill="#3F5EFB" opacity="0.9" />
            <text x="11" y="17" fill="white" fontSize="14" fontWeight="bold" fontFamily="sans-serif">?</text>
          </g>
        </svg>
      </div>
    </div>
    <div className="text-[14px] text-gray-400 font-normal">{label}</div>
  </div>
);

const ChartBox: React.FC<{ 
  title: string; 
  children?: React.ReactNode; 
  dropdown?: string; 
  className?: string;
  hasEmptyState?: boolean;
}> = ({ title, children, dropdown, className, hasEmptyState }) => (
  <div className={`bg-white rounded-[4px] border border-gray-100 shadow-sm flex flex-col hover:shadow-md transition-shadow ${className}`}>
    <div className="p-4 px-6 border-b border-gray-50 flex items-center justify-between">
      <div className="flex items-center gap-1.5 text-[14px] font-semibold text-gray-700">
        {title}
        <HelpCircle size={14} className="text-gray-300 cursor-help" />
      </div>
      {dropdown && (
        <button className="px-2.5 py-0.5 bg-gray-50 border border-gray-200 rounded text-[11px] text-gray-500 flex items-center gap-1.5 hover:border-gray-400 transition-colors font-medium">
          {dropdown} <ChevronDown size={11} />
        </button>
      )}
    </div>
    <div className="flex-1 p-4">
      {hasEmptyState ? <EmptyState /> : children}
    </div>
  </div>
);

const MOCK_EMPTY_CHART_DATA = [
  { name: '2026-04-15', val: 0 },
  { name: '2026-04-16', val: 0 },
  { name: '2026-04-17', val: 0 },
  { name: '2026-04-18', val: 0 },
  { name: '2026-04-19', val: 0 },
  { name: '2026-04-20', val: 0 },
  { name: '2026-04-21', val: 0 },
  { name: '2026-04-22', val: 0 },
];

const EmptyChart: React.FC<{ color?: string }> = ({ color = "#7C3AED" }) => (
  <div className="h-full w-full opacity-30">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={MOCK_EMPTY_CHART_DATA}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F2F5" />
        <XAxis 
          dataKey="name" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 10, fill: '#94A3B8' }}
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 10, fill: '#94A3B8' }}
        />
        <Area 
          type="monotone" 
          dataKey="val" 
          stroke={color} 
          fill={color} 
          fillOpacity={0.05} 
          strokeWidth={1}
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

const MOCK_STATS_DATA = [
  { name: '04-16', users: 180, conversations: 2400, tokens: 42.0 },
  { name: '04-17', users: 195, conversations: 2600, tokens: 48.2 },
  { name: '04-18', users: 210, conversations: 2800, tokens: 51.5 },
  { name: '04-19', users: 190, conversations: 2500, tokens: 46.8 },
  { name: '04-20', users: 215, conversations: 2950, tokens: 53.4 },
  { name: '04-21', users: 228, conversations: 3046, tokens: 56.1 },
  { name: '04-22', users: 228, conversations: 3046, tokens: 56.1 },
];

const formatNumber = (num: number) => new Intl.NumberFormat('en-US').format(num);

// --- End Helpers ---

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  isOpen?: boolean;
  active?: boolean;
  hasSubmenu?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ 
  icon: Icon, 
  label, 
  isOpen, 
  active, 
  hasSubmenu, 
  children,
  onClick 
}) => {
  return (
    <div className="w-full">
      <button
        onClick={onClick}
        className={`w-full flex items-center justify-between px-4 py-3 text-[13px] transition-colors cursor-pointer
          ${active && !hasSubmenu ? 'bg-[#E6F4FF] text-[#1677FF] border-r-2 border-[#1677FF]' : 'text-gray-600 hover:bg-gray-50'}
          ${active && hasSubmenu && !isOpen ? 'text-[#1677FF]' : ''}
        `}
      >
        <div className="flex items-center gap-3">
          <Icon size={16} />
          <span>{label}</span>
        </div>
        {hasSubmenu && (
          <div className="transition-transform duration-200" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
            <ChevronDown size={14} className="text-gray-400" />
          </div>
        )}
      </button>
      <AnimatePresence>
        {isOpen && children && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-[#F5F7FA]"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SubItem: React.FC<{ label: string; active?: boolean }> = ({ label, active }) => (
  <div className={`pl-12 py-2 pr-4 text-[13px] cursor-pointer transition-colors
    ${active ? 'bg-[#E6F4FF] text-[#1677FF] border-r-2 border-[#1677FF]' : 'text-gray-500 hover:text-gray-800'}
  `}>
    {label}
  </div>
);

export default function App() {
  const [activeMenu, setActiveMenu] = useState('评测集');
  const [timeRangeOpen, setTimeRangeOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState('自定义');
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [startDate, setStartDate] = useState('2026-04-22');
  const [startTime, setStartTime] = useState({ h: 8, m: 8, s: 30 });
  const [endDate, setEndDate] = useState('2026-04-22');
  const [endTime, setEndTime] = useState({ h: 9, m: 8, s: 30 });
  
  const [panelMonth, setPanelMonth] = useState({ y: 2026, m: 3 }); // April (0-indexed)

  const [selectedSpanType, setSelectedSpanType] = useState('Root Span');
  const [spanTypeOpen, setSpanTypeOpen] = useState(false);
  const [selectedSourceType, setSelectedSourceType] = useState('SDK 上报');
  const [sourceTypeOpen, setSourceTypeOpen] = useState(false);
  
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState([{ field: '', operator: '', value: '' }]);

  const [selectedTrace, setSelectedTrace] = useState<any>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const [statsActiveTab, setStatsActiveTab] = useState('业务统计');
  const [statsAgentType, setStatsAgentType] = useState('数字员工智能体');
  const [statsAgentDropdownOpen, setStatsAgentDropdownOpen] = useState(false);
  const [statsTimeRange, setStatsTimeRange] = useState('过去 7 天');

  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    '评测': true,
    '观测': true
  });

  const toggleMenu = (menu: string) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menu]: !prev[menu]
    }));
  };

  const renderContent = () => {
    if (activeMenu === '统计') {
      return (
        <div className="flex-1 flex flex-col bg-[#F7F9FB] overflow-auto">
          {/* Top Bar */}
          <div className="px-6 py-4 flex items-center justify-between bg-white border-b border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-[18px] font-medium text-gray-800">统计</span>
              <span className="text-gray-300 mx-1">|</span>
              <div className="relative">
                <div 
                  className="flex items-center gap-1 text-[14px] text-gray-700 hover:text-[#1677FF] cursor-pointer group transition-colors px-2 py-1 rounded hover:bg-gray-50"
                  onClick={() => setStatsAgentDropdownOpen(!statsAgentDropdownOpen)}
                >
                  {statsAgentType}
                  <ChevronDown size={14} className={`text-gray-300 group-hover:text-[#1677FF] transition-transform duration-200 ${statsAgentDropdownOpen ? 'rotate-180' : ''}`} />
                </div>
                
                <AnimatePresence>
                  {statsAgentDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-20" onClick={() => setStatsAgentDropdownOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="absolute left-0 top-full mt-2 w-[180px] bg-white rounded-lg shadow-[0_6px_16px_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] z-30 py-1 border border-gray-50 overflow-hidden"
                      >
                        {['数字员工智能体', 'SDK上报', 'Prompt开发'].map((type) => (
                          <button
                            key={type}
                            onClick={() => {
                              setStatsAgentType(type);
                              setStatsAgentDropdownOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-[13.5px] transition-colors
                              ${statsAgentType === type 
                                ? 'bg-[#E6F4FF] text-[#1677FF] font-medium' 
                                : 'text-gray-600 hover:bg-[#F5F7FA]'}
                            `}
                          >
                            {type}
                          </button>
                        ))}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative group">
                <select className="appearance-none pl-3 pr-8 py-1.5 border border-gray-200 rounded text-[13px] bg-white text-gray-600 focus:outline-none focus:border-[#1677FF] hover:border-gray-300 transition-colors cursor-pointer min-w-[124px]">
                  <option>BotName</option>
                </select>
                <ChevronDown size={14} className="absolute right-2 top-2.5 text-gray-400 pointer-events-none" />
              </div>
              <div className="relative group">
                <select 
                  value={statsTimeRange}
                  onChange={(e) => setStatsTimeRange(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-1.5 border border-gray-200 rounded text-[13px] bg-white text-gray-600 focus:outline-none focus:border-[#1677FF] hover:border-gray-300 transition-colors cursor-pointer min-w-[124px]"
                >
                  <option>过去 7 天</option>
                  <option>过去 30 天</option>
                  <option>过去 60 天</option>
                </select>
                <ChevronDown size={14} className="absolute right-2 top-2.5 text-gray-400 pointer-events-none" />
              </div>
              <button className="p-2 border border-gray-200 rounded hover:bg-gray-50 transition-colors bg-white shadow-sm">
                <RotateCw size={14} className="text-gray-600" />
              </button>
            </div>
            <div className="flex items-center gap-1.5 text-[12px] text-gray-400 font-medium">
              <Info size={14} className="text-gray-300" />
              昨日数据 10:00 完成更新
            </div>
          </div>

          {/* Tabs */}
          <div className="px-6 flex items-center gap-2 mb-4">
            <button 
              onClick={() => setStatsActiveTab('业务统计')}
              className={`px-4 py-1.5 rounded text-[13px] font-medium transition-all ${statsActiveTab === '业务统计' ? 'bg-[#3F5EFB] text-white shadow-lg shadow-blue-100' : 'text-gray-500 hover:bg-white hover:text-gray-800'}`}
            >
              业务统计
            </button>
            <button 
              onClick={() => setStatsActiveTab('稳定性统计')}
              className={`px-4 py-1.5 rounded text-[13px] font-medium transition-all ${statsActiveTab === '稳定性统计' ? 'bg-[#3F5EFB] text-white shadow-lg shadow-blue-100' : 'text-gray-500 hover:bg-white hover:text-gray-800'}`}
            >
              稳定性统计
            </button>
          </div>

          {statsActiveTab === '业务统计' ? (
            <>
              {/* Summary Cards */}
              <div className="px-6 grid grid-cols-5 gap-4 mb-4">
                {[
                  { label: '累计 Token 消耗', value: 46705892, sub: '累计数据' },
                  { label: '累计用户数', value: 772, sub: '累计数据' },
                  { label: '累计对话数', value: 10462, sub: '累计数据' },
                  { label: '用户数', value: 228 },
                  { label: '对话数', value: 3046 },
                ].map((card, i) => (
                  <div key={i} className="bg-white p-5 rounded-[4px] border border-gray-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group">
                    <div className="flex items-center gap-1.5 text-[13px] text-gray-500 mb-2 font-medium">
                      {card.label}
                      <HelpCircle size={14} className="text-gray-300 cursor-help group-hover:text-gray-400 transition-colors" />
                    </div>
                    <div className="text-[28px] font-bold text-gray-800 leading-tight mb-2 tracking-tight">
                      {typeof card.value === 'number' ? formatNumber(card.value) : card.value}
                    </div>
                    {card.sub && <div className="text-[12px] text-gray-400 border-t border-gray-50 pt-2">{card.sub}</div>}
                  </div>
                ))}
              </div>

              {/* Main Chart Box */}
              <div className="px-6 mb-4">
                <div className="bg-white rounded-[4px] border border-gray-100 shadow-sm flex flex-col min-h-[420px] hover:shadow-md transition-shadow">
                  <div className="p-4 px-6 border-b border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[14px] font-semibold text-gray-700">
                      Token 消耗
                      <HelpCircle size={14} className="text-gray-300 cursor-help" />
                    </div>
                    <div className="relative">
                      <button className="px-3 py-1 bg-gray-50 border border-gray-200 rounded text-[12px] text-gray-500 flex items-center gap-1.5 hover:border-gray-400 transition-colors font-medium">
                        千 Tokens <ChevronDown size={12} />
                      </button>
                    </div>
                  </div>
                  <div className="flex-1 p-6 flex flex-col">
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={MOCK_STATS_DATA}>
                          <defs>
                            <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3F5EFB" stopOpacity={0.1}/>
                              <stop offset="95%" stopColor="#3F5EFB" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F2F5" />
                          <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 12, fill: '#94A3B8' }}
                            dy={10}
                          />
                          <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 12, fill: '#94A3B8' }}
                          />
                          <Tooltip 
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="tokens" 
                            stroke="#3F5EFB" 
                            strokeWidth={2}
                            fillOpacity={1} 
                            fill="url(#colorTokens)" 
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Grid */}
              <div className="px-6 pb-6 grid grid-cols-3 gap-4">
                {[
                  { label: '用户数', dataKey: 'users', color: '#1677FF' },
                  { label: '对话数', dataKey: 'conversations', color: '#52C41A' },
                  { label: '人均对话数', value: 13.36, isAvg: true, color: '#FADB14' }
                ].map((box, i) => (
                  <div key={i} className="bg-white rounded-[4px] border border-gray-100 shadow-sm min-h-[320px] flex flex-col hover:shadow-md transition-shadow">
                    <div className="p-4 px-6 border-b border-gray-50 flex items-center gap-1.5 text-[14px] font-semibold text-gray-700">
                      {box.label}
                      <HelpCircle size={14} className="text-gray-300 cursor-help" />
                    </div>
                    <div className="flex-1 p-4">
                      {box.isAvg ? (
                        <div className="h-full flex flex-col items-center justify-center">
                          <div className="text-[48px] font-bold text-gray-800 mb-2">{box.value}</div>
                          <div className="text-[14px] text-gray-400">平均每位用户产生的对话数量</div>
                        </div>
                      ) : (
                        <div className="h-[200px] w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={MOCK_STATS_DATA}>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#FAFAFA" />
                              <XAxis dataKey="name" hide />
                              <YAxis hide />
                              <Tooltip />
                              <Area 
                                type="monotone" 
                                dataKey={box.dataKey} 
                                stroke={box.color} 
                                fill={box.color} 
                                fillOpacity={0.1} 
                                strokeWidth={2}
                              />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="px-6 pb-6 space-y-6">
              {/* --- Stability Top Section (Image 7) --- */}
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: 'Span 错误率', value: '-- %' },
                    { label: '模型调用错误率', value: '-- %' },
                    { label: '模型调用耗时均值', value: '-- ms' },
                    { label: '模型 Tokens 消耗', value: '0 ↑', sub: '环比 - 0.00%' },
                  ].map((card, i) => (
                    <div key={i} className="bg-white p-5 rounded-[4px] border border-gray-100 shadow-sm transition-shadow hover:shadow-md">
                      <div className="flex items-center gap-1.5 text-[13px] text-gray-500 mb-2 font-medium">
                        {card.label}
                        <HelpCircle size={14} className="text-gray-300 cursor-help" />
                      </div>
                      <div className="text-[24px] font-bold text-gray-800 leading-tight mb-1">{card.value}</div>
                      {card.sub && <div className="text-[11px] text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded w-fit">{card.sub}</div>}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: '工具调用次数', value: '0 次', sub: '环比 - 0.00%' },
                    { label: '工具调用错误率', value: '-- %' },
                    { label: '工具调用耗时均值', value: '-- ms' },
                  ].map((card, i) => (
                    <div key={i} className="bg-white p-5 rounded-[4px] border border-gray-100 shadow-sm transition-shadow hover:shadow-md">
                      <div className="flex items-center gap-1.5 text-[13px] text-gray-500 mb-2 font-medium">
                        {card.label}
                        <HelpCircle size={14} className="text-gray-300 cursor-help" />
                      </div>
                      <div className="text-[24px] font-bold text-gray-800 leading-tight mb-1">{card.value}</div>
                      {card.sub && <div className="text-[11px] text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded w-fit">{card.sub}</div>}
                    </div>
                  ))}
                </div>

                {/* Model Details Inside Top Section (Image 7) */}
                <div className="bg-white rounded-[4px] border border-gray-100 shadow-sm flex flex-col p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-[15px] font-bold text-gray-800">模型</span>
                    <div className="relative group">
                      <select className="appearance-none pl-3 pr-8 py-1 bg-gray-50 border border-gray-200 rounded text-[12px] text-gray-600 focus:outline-none focus:border-[#1677FF] hover:border-gray-300 transition-colors cursor-pointer min-w-[100px]">
                        <option>全部模型</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1.5 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-8 pb-4">
                    {[
                      { label: 'Tokens 消耗', value: '0.00' },
                      { label: 'Input Tokens 消耗', value: '0.00' },
                      { label: 'Output Tokens 消耗', value: '0.00' },
                    ].map((item, i) => (
                      <div key={i}>
                        <div className="flex items-center gap-1.5 text-[13px] text-gray-400 mb-1">
                          {item.label}
                          <HelpCircle size={14} className="text-gray-200" />
                        </div>
                        <div className="text-[22px] font-bold text-gray-700">{item.value}</div>
                      </div>
                    ))}
                  </div>
                  <div className="h-[280px] w-full border-t border-gray-50 pt-6">
                    <div className="h-full w-full opacity-40">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={MOCK_EMPTY_CHART_DATA}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F2F5" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                          <Area type="monotone" dataKey="val" stroke="#3F5EFB" fill="#3F5EFB" fillOpacity={0.05} />
                          <Area type="monotone" dataKey="val" stroke="#10B981" fill="#10B981" fillOpacity={0.05} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>

              {/* --- Context Statistics (Image 1) --- */}
              <div className="space-y-4">
                <div className="text-[15px] font-bold text-gray-700 mt-6">上下文统计</div>
                <div className="grid grid-cols-2 gap-4">
                  <ChartBox title="Agent 上下文耗时分布" hasEmptyState />
                  <ChartBox title="Agent 上下文 Token 消耗分布" hasEmptyState />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <ChartBox title="Agent 平均执行步数" className="min-h-[220px]"><EmptyChart color="#8B5CF6" /></ChartBox>
                  <ChartBox title="Agent 平均执行工具数" className="min-h-[220px]"><EmptyChart color="#F59E0B" /></ChartBox>
                  <ChartBox title="Agent 平均调用模型次数" className="min-h-[220px]"><EmptyChart color="#10B981" /></ChartBox>
                </div>
              </div>

              {/* --- Memory & Knowledge Base Tools (Image 2) --- */}
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="text-[15px] font-bold text-gray-700">记忆工具</div>
                  <div className="grid grid-cols-3 gap-4">
                    <ChartBox title="长期记忆工具调用时延" dropdown="Avg" className="min-h-[220px]"><EmptyChart color="#6366F1" /></ChartBox>
                    <ChartBox title="长期记忆工具上下文 Token 消耗数" className="min-h-[220px]"><EmptyChart color="#3F5EFB" /></ChartBox>
                    <ChartBox title="长期记忆工具上下文 Token 消耗占比" className="min-h-[220px]"><EmptyChart color="#EC4899" /></ChartBox>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="text-[15px] font-bold text-gray-700">知识库工具</div>
                  <div className="grid grid-cols-3 gap-4">
                    <ChartBox title="知识库工具调用时延" dropdown="Avg" className="min-h-[220px]"><EmptyChart color="#6366F1" /></ChartBox>
                    <ChartBox title="知识库工具上下文 Token 消耗数" className="min-h-[220px]"><EmptyChart color="#3F5EFB" /></ChartBox>
                    <ChartBox title="知识库工具上下文 Token 消耗占比" className="min-h-[220px]"><EmptyChart color="#EC4899" /></ChartBox>
                  </div>
                </div>
              </div>

              {/* --- Service Calls (Image 3) --- */}
              <div className="space-y-4">
                <div className="text-[15px] font-bold text-gray-700">服务调用</div>
                <div className="grid grid-cols-2 gap-4">
                  <ChartBox title="Trace 上报量" className="min-h-[240px]"><EmptyChart color="#3F5EFB" /></ChartBox>
                  <ChartBox title="服务 QPS | QPM" dropdown="QPS" className="min-h-[240px]"><EmptyChart color="#3F5EFB" /></ChartBox>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <ChartBox title="整体耗时" dropdown="Avg" className="min-h-[240px]"><EmptyChart color="#10B981" /></ChartBox>
                  <ChartBox title="服务请求成功率" className="min-h-[240px]"><EmptyChart color="#3F5EFB" /></ChartBox>
                </div>
              </div>

              {/* --- Tool Calls (Image 4) --- */}
              <div className="space-y-4">
                <div className="text-[15px] font-bold text-gray-700">工具调用</div>
                <div className="grid grid-cols-2 gap-4">
                  <ChartBox title="工具调用成功率" className="min-h-[240px]"><EmptyChart color="#10B981" /></ChartBox>
                  <ChartBox title="工具调用 Token 数" className="min-h-[240px]"><EmptyChart color="#3F5EFB" /></ChartBox>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <ChartBox title="工具调用分布" hasEmptyState className="min-h-[300px]" />
                  <ChartBox title="工具调用错误码分布" hasEmptyState className="min-h-[300px]" />
                </div>
              </div>

              {/* --- Model Performance (Image 5 & 6) --- */}
              <div className="space-y-4">
                <div className="text-[15px] font-bold text-gray-700">模型性能</div>
                <div className="grid grid-cols-2 gap-4">
                  <ChartBox title="Time To First Token" dropdown="Avg" className="min-h-[240px]"><EmptyChart color="#3F5EFB" /></ChartBox>
                  <ChartBox title="Time Per Output Token" dropdown="Avg" className="min-h-[240px]"><EmptyChart color="#3F5EFB" /></ChartBox>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <ChartBox title="模型分布" hasEmptyState className="min-h-[300px]" dropdown="调用频次" />
                  <ChartBox title="模型调用错误码分布" hasEmptyState className="min-h-[300px]" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <ChartBox title="模型 QPS | QPM" dropdown="QPS" className="min-h-[240px]"><EmptyChart color="#3F5EFB" /></ChartBox>
                  <ChartBox title="模型请求成功率" className="min-h-[240px]"><EmptyChart color="#3F5EFB" /></ChartBox>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <ChartBox title="模型 Token 速率" dropdown="Avg" className="min-h-[240px]"><EmptyChart color="#3F5EFB" /></ChartBox>
                  <ChartBox title="模型调用总耗时" dropdown="Avg" className="min-h-[240px]"><EmptyChart color="#3F5EFB" /></ChartBox>
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }

    if (activeMenu === 'Trace') {
      return (
        <div className="flex-1 flex flex-col bg-[#F0F2F5] px-6 py-4 overflow-hidden">
          <div className="bg-white rounded-[4px] shadow-sm flex flex-col h-full overflow-hidden">
            {/* Page Header / Title */}
            <div className="px-5 pt-5 pb-4">
              <h1 className="text-[20px] font-medium text-gray-800">Trace</h1>
            </div>

            {/* Filter Bar */}
            <div className="px-5 pb-4 flex items-center justify-between border-b border-gray-100">
              <div className="flex items-center gap-2">
                {/* Time Range Dropdown */}
                <div className="relative">
                  <button 
                    onClick={() => setTimeRangeOpen(!timeRangeOpen)}
                    className={`flex items-center justify-between gap-2 pl-3 pr-2 py-1.5 border rounded text-[13px] transition-all cursor-pointer min-w-[90px]
                      ${timeRangeOpen || selectedTimeRange === '自定义' ? 'border-[#1677FF] ring-2 ring-blue-50' : 'border-gray-200 hover:border-gray-300'}
                    `}
                  >
                    <span className={selectedTimeRange === '自定义' ? 'text-[#1677FF]' : 'text-gray-600'}>{selectedTimeRange}</span>
                    <ChevronDown size={14} className="text-gray-400" />
                  </button>

                  <AnimatePresence>
                    {timeRangeOpen && (
                      <>
                        <div className="fixed inset-0 z-20" onClick={() => setTimeRangeOpen(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          className="absolute left-0 top-full mt-1 w-[140px] bg-white rounded-lg shadow-[0_6px_16px_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] z-30 py-1 border border-gray-50"
                        >
                          {[
                            { label: '过去 1 小时' },
                            { label: '过去 3 小时' },
                            { label: '过去 1 天' },
                            { label: '过去 3 天' },
                            { label: '过去 7 天', suffix: <Gem size={12} className="text-[#1677FF]" /> },
                            { label: '自定义' }
                          ].map((item) => (
                            <button
                              key={item.label}
                              onClick={() => {
                                setSelectedTimeRange(item.label);
                                setTimeRangeOpen(false);
                              }}
                              className={`w-full flex items-center px-3 py-1.5 px-8 text-[13px] hover:bg-gray-50 transition-colors relative
                                ${selectedTimeRange === item.label ? 'text-[#1677FF] font-medium' : 'text-gray-600'}
                              `}
                            >
                              {selectedTimeRange === item.label && (
                                <Check size={14} className="absolute left-2.5 text-[#1677FF]" />
                              )}
                              <span className="flex-1 text-left">{item.label}</span>
                              {item.suffix}
                            </button>
                          ))}
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>

                {/* Date Picker Display - Only show when '自定义' is selected */}
                {selectedTimeRange === '自定义' && (
                  <div className="relative">
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      onClick={() => setDatePickerOpen(!datePickerOpen)}
                      className={`flex items-center gap-2 pl-3 pr-4 py-1.5 border rounded text-[13px] bg-white transition-all cursor-pointer group whitespace-nowrap
                        ${datePickerOpen ? 'border-[#1677FF] ring-2 ring-blue-50' : 'border-gray-200 hover:border-gray-300'}
                      `}
                    >
                      <Calendar size={14} className="text-gray-400 group-hover:text-gray-500" />
                      <span className="text-gray-600">
                        {startDate} {startTime.h.toString().padStart(2, '0')}:{startTime.m.toString().padStart(2, '0')}:{startTime.s.toString().padStart(2, '0')} ~ 
                        {endDate} {endTime.h.toString().padStart(2, '0')}:{endTime.m.toString().padStart(2, '0')}:{endTime.s.toString().padStart(2, '0')}
                      </span>
                      <ChevronDown size={14} className="text-gray-400 ml-2" />
                    </motion.div>

                    <AnimatePresence>
                      {datePickerOpen && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setDatePickerOpen(false)} />
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            className="absolute left-0 top-full mt-2 bg-white rounded-lg shadow-[0_6px_16px_rgba(0,0,0,0.08),0_9px_28px_8px_rgba(0,0,0,0.05)] z-50 border border-gray-100 p-0 flex flex-col overflow-hidden min-w-[640px]"
                          >
                            <div className="flex border-b border-gray-100 h-full">
                              {/* Left Panel: Start Time */}
                              <div className="flex flex-col border-r border-gray-100">
                                <div className="p-3 border-b border-gray-50 flex items-center justify-between bg-[#FAFAFA]">
                                  <div className="flex items-center gap-1">
                                    <button onClick={() => setPanelMonth(p => ({ ...p, m: p.m - 1 }))} className="p-1 hover:bg-gray-200 rounded text-gray-400"><ChevronsLeft size={16} /></button>
                                    <button className="text-[13px] font-medium text-gray-700 px-2">{panelMonth.y}年 {panelMonth.m + 1}月</button>
                                    <button onClick={() => setPanelMonth(p => ({ ...p, m: p.m + 1 }))} className="p-1 hover:bg-gray-200 rounded text-gray-400"><ChevronsRight size={16} /></button>
                                  </div>
                                  <div className="text-[12px] font-medium text-[#1677FF] bg-blue-50 px-2 py-0.5 rounded">开始时间</div>
                                </div>
                                <div className="flex">
                                  <CalendarPanel 
                                    year={panelMonth.y} 
                                    month={panelMonth.m} 
                                    selectedDate={startDate} 
                                    onSelect={(d) => setStartDate(d)} 
                                  />
                                  <div className="flex border-l border-gray-50 items-center justify-center p-2 pt-4">
                                    <TimePickerColumn total={24} selected={startTime.h} onSelect={(h) => setStartTime(s => ({ ...s, h }))} />
                                    <TimePickerColumn total={60} selected={startTime.m} onSelect={(m) => setStartTime(s => ({ ...s, m }))} />
                                    <TimePickerColumn total={60} selected={startTime.s} onSelect={(s) => setStartTime(st => ({ ...st, s }))} />
                                  </div>
                                </div>
                                <div className="p-2 px-4 text-[12px] text-gray-400 border-t border-gray-50 flex items-center justify-between">
                                  <span>选择开始日期和具体时刻</span>
                                  <span className="font-mono text-[#1677FF]">{startDate} {startTime.h.toString().padStart(2, '0')}:{startTime.m.toString().padStart(2, '0')}:{startTime.s.toString().padStart(2, '0')}</span>
                                </div>
                              </div>

                              {/* Right Panel: End Time */}
                              <div className="flex flex-col">
                                <div className="p-3 border-b border-gray-50 flex items-center justify-between bg-[#FAFAFA]">
                                  <div className="flex items-center gap-1">
                                    <button className="text-[13px] font-medium text-gray-700 px-2">{panelMonth.y}年 {panelMonth.m + 1}月</button>
                                  </div>
                                  <div className="text-[12px] font-medium text-orange-500 bg-orange-50 px-2 py-0.5 rounded">结束时间</div>
                                </div>
                                <div className="flex">
                                  <CalendarPanel 
                                    year={panelMonth.y} 
                                    month={panelMonth.m} 
                                    selectedDate={endDate} 
                                    onSelect={(d) => setEndDate(d)} 
                                  />
                                  <div className="flex border-l border-gray-50 items-center justify-center p-2 pt-4">
                                    <TimePickerColumn total={24} selected={endTime.h} onSelect={(h) => setEndTime(s => ({ ...s, h }))} />
                                    <TimePickerColumn total={60} selected={endTime.m} onSelect={(m) => setEndTime(s => ({ ...s, m }))} />
                                    <TimePickerColumn total={60} selected={endTime.s} onSelect={(s) => setEndTime(st => ({ ...st, s }))} />
                                  </div>
                                </div>
                                <div className="p-2 px-4 text-[12px] text-gray-400 border-t border-gray-50 flex items-center justify-between">
                                  <span>设置查询结束的具体时刻</span>
                                  <span className="font-mono text-orange-500">{endDate} {endTime.h.toString().padStart(2, '0')}:{endTime.m.toString().padStart(2, '0')}:{endTime.s.toString().padStart(2, '0')}</span>
                                </div>
                              </div>
                            </div>

                            {/* Footer */}
                            <div className="p-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                              <div className="flex gap-2">
                                <button onClick={() => setDatePickerOpen(false)} className="px-5 py-1.5 text-gray-500 hover:text-gray-800 text-[13px] font-medium transition-colors">取消</button>
                              </div>
                              <div className="flex gap-3">
                                <button 
                                  onClick={() => {
                                    setStartDate('2026-04-22'); setStartTime({ h: 8, m: 8, s: 30 });
                                    setEndDate('2026-04-22'); setEndTime({ h: 9, m: 8, s: 30 });
                                  }}
                                  className="px-4 py-1.5 text-[#1677FF] hover:bg-blue-50 rounded text-[13px] transition-colors"
                                >
                                  重置
                                </button>
                                <button 
                                  onClick={() => setDatePickerOpen(false)}
                                  className="px-6 py-1.5 bg-[#1677FF] text-white rounded text-[13px] font-medium shadow-sm hover:bg-[#4096ff] transition-colors"
                                >
                                  确 认
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {/* Span Type Dropdown */}
                <div className="relative">
                  <button 
                    onClick={() => setSpanTypeOpen(!spanTypeOpen)}
                    className={`flex items-center justify-between gap-2 pl-3 pr-2 py-1.5 border rounded text-[13px] transition-all cursor-pointer min-w-[110px] whitespace-nowrap
                      ${spanTypeOpen ? 'border-[#1677FF] ring-2 ring-blue-50' : 'border-gray-200 hover:border-gray-300'}
                    `}
                  >
                    <span className="text-gray-600">{selectedSpanType}</span>
                    <ChevronDown size={14} className="text-gray-400 shrink-0" />
                  </button>

                  <AnimatePresence>
                    {spanTypeOpen && (
                      <>
                        <div className="fixed inset-0 z-20" onClick={() => setSpanTypeOpen(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          className="absolute left-0 top-full mt-1 min-w-full w-max bg-white rounded-lg shadow-[0_6px_16px_rgba(0,0,0,0.08)] z-30 py-1 border border-gray-50 overflow-hidden"
                        >
                          {['Root Span', 'All Span', 'Model Span'].map((type) => (
                            <button
                              key={type}
                              onClick={() => {
                                setSelectedSpanType(type);
                                setSpanTypeOpen(false);
                              }}
                              className={`w-full flex items-center px-8 py-1.5 text-[13px] hover:bg-gray-50 transition-colors relative whitespace-nowrap
                                ${selectedSpanType === type ? 'text-[#1677FF] font-medium' : 'text-gray-600'}
                              `}
                            >
                              {selectedSpanType === type && (
                                <Check size={14} className="absolute left-2.5 text-[#1677FF]" />
                              )}
                              <span className="flex-1 text-left">{type}</span>
                            </button>
                          ))}
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>

                {/* Source Type Dropdown */}
                <div className="relative">
                  <button 
                    onClick={() => setSourceTypeOpen(!sourceTypeOpen)}
                    className={`flex items-center justify-between gap-2 pl-3 pr-2 py-1.5 border rounded text-[13px] transition-all cursor-pointer min-w-[110px] whitespace-nowrap
                      ${sourceTypeOpen ? 'border-[#1677FF] ring-2 ring-blue-50' : 'border-gray-200 hover:border-gray-300'}
                    `}
                  >
                    <span className="text-gray-600">{selectedSourceType}</span>
                    <ChevronDown size={14} className="text-gray-400 shrink-0" />
                  </button>

                  <AnimatePresence>
                    {sourceTypeOpen && (
                      <>
                        <div className="fixed inset-0 z-20" onClick={() => setSourceTypeOpen(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          className="absolute left-0 top-full mt-1 min-w-full w-max bg-white rounded-lg shadow-[0_6px_16px_rgba(0,0,0,0.08)] z-30 py-1 border border-gray-50 overflow-hidden"
                        >
                          {['数字员工智能体', 'SDK 上报'].map((type) => (
                            <button
                              key={type}
                              onClick={() => {
                                setSelectedSourceType(type);
                                setSourceTypeOpen(false);
                              }}
                              className={`w-full flex items-center px-8 py-1.5 text-[13px] hover:bg-gray-50 transition-colors relative whitespace-nowrap
                                ${selectedSourceType === type ? 'text-[#1677FF] font-medium' : 'text-gray-600'}
                              `}
                            >
                              {selectedSourceType === type && (
                                <Check size={14} className="absolute left-2.5 text-[#1677FF]" />
                              )}
                              <span className="flex-1 text-left">{type}</span>
                            </button>
                          ))}
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>

                {/* Filter Button & Popover */}
                <div className="relative">
                  <button 
                    onClick={() => setFilterOpen(!filterOpen)}
                    className={`flex items-center gap-2 px-3 py-1.5 border rounded text-[13px] transition-all cursor-pointer
                      ${filterOpen || filters.some(f => f.field) ? 'border-[#1677FF] text-[#1677FF] bg-blue-50' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}
                    `}
                  >
                    <Filter size={14} /> 过滤器
                    {filters.filter(f => f.field).length > 0 && (
                      <span className="bg-[#1677FF] text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px]">
                        {filters.filter(f => f.field).length}
                      </span>
                    )}
                  </button>

                  <AnimatePresence>
                    {filterOpen && (
                      <>
                        <div className="fixed inset-0 z-40" onClick={() => setFilterOpen(false)} />
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: 10 }}
                          className="absolute left-0 top-full mt-2 w-[600px] bg-white rounded-lg shadow-[0_6px_16px_rgba(0,0,0,0.08),0_9px_28px_8px_rgba(0,0,0,0.05)] z-50 border border-gray-100 flex flex-col"
                        >
                          {/* Filter Header */}
                          <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
                            <span className="text-[14px] font-medium text-gray-800">过滤器</span>
                            <button 
                              onClick={() => setFilters([{ field: '', operator: '', value: '' }])}
                              className="text-[13px] text-gray-400 hover:text-gray-600 transition-colors"
                            >
                              清空筛选
                            </button>
                          </div>

                          {/* Filter Content */}
                          <div className="p-4 bg-white">
                            <div className="border border-gray-100 rounded-lg p-4 space-y-4">
                              {filters.map((filter, index) => (
                                <div key={index} className="flex items-center gap-2">
                                  <div className="flex-1 grid grid-cols-12 gap-2">
                                    {/* Field Select */}
                                    <div className="col-span-5 relative group">
                                      <select 
                                        value={filter.field}
                                        onChange={(e) => {
                                          const newFilters = [...filters];
                                          newFilters[index].field = e.target.value;
                                          setFilters(newFilters);
                                        }}
                                        className="w-full appearance-none pl-3 pr-8 py-1.5 border border-gray-200 rounded text-[13px] bg-white text-gray-600 focus:outline-none focus:border-[#1677FF] hover:border-gray-300 transition-colors cursor-pointer"
                                      >
                                        <option value="" disabled>选择筛选项</option>
                                        <option value="messageID">messageID</option>
                                        <option value="TraceID">TraceID</option>
                                        <option value="UserID">UserID</option>
                                        <option value="AgentID">AgentID</option>
                                      </select>
                                      <ChevronDown size={14} className="absolute right-2 top-2.5 text-gray-400 pointer-events-none" />
                                    </div>

                                    {/* Operator Select */}
                                    <div className="col-span-3 relative group">
                                      <select 
                                        value={filter.operator}
                                        onChange={(e) => {
                                          const newFilters = [...filters];
                                          newFilters[index].operator = e.target.value;
                                          setFilters(newFilters);
                                        }}
                                        className="w-full appearance-none pl-3 pr-8 py-1.5 border border-gray-200 rounded text-[13px] bg-[#F5F7FA] text-gray-600 focus:outline-none focus:border-[#1677FF] hover:border-gray-300 transition-colors cursor-pointer"
                                      >
                                        <option value="" disabled>运算符</option>
                                        <option value="属于">属于</option>
                                        <option value="不属于">不属于</option>
                                        <option value="为空">为空</option>
                                        <option value="不为空">不为空</option>
                                      </select>
                                      <ChevronDown size={14} className="absolute right-2 top-2.5 text-gray-400 pointer-events-none" />
                                    </div>

                                    {/* Value Input */}
                                    <div className="col-span-4">
                                      <input 
                                        type="text" 
                                        placeholder="输入目标值"
                                        value={filter.value}
                                        onChange={(e) => {
                                          const newFilters = [...filters];
                                          newFilters[index].value = e.target.value;
                                          setFilters(newFilters);
                                        }}
                                        disabled={filter.operator === '为空' || filter.operator === '不为空'}
                                        className="w-full px-3 py-1.5 border border-gray-200 rounded text-[13px] bg-[#F5F7FA] text-gray-600 focus:outline-none focus:border-[#1677FF] hover:border-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                      />
                                    </div>
                                  </div>

                                  <button 
                                    onClick={() => {
                                      if (filters.length > 1) {
                                        setFilters(filters.filter((_, i) => i !== index));
                                      } else {
                                        setFilters([{ field: '', operator: '', value: '' }]);
                                      }
                                    }}
                                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                                  >
                                    <X size={16} />
                                  </button>
                                </div>
                              ))}

                              <button 
                                onClick={() => setFilters([...filters, { field: '', operator: '', value: '' }])}
                                className="flex items-center gap-1 text-[13px] text-[#1677FF] font-medium hover:text-[#4096ff] transition-colors py-1"
                              >
                                <Plus size={14} /> 添加筛选条件
                              </button>
                            </div>
                          </div>

                          {/* Filter Footer */}
                          <div className="px-4 py-3 bg-[#FAFAFA] border-t border-gray-100 flex justify-end">
                            <button 
                              onClick={() => setFilterOpen(false)}
                              disabled={!(!filters.some(f => !f.field && !f.operator && !f.value) && filters.every(f => f.field && f.operator && (['为空', '不为空'].includes(f.operator) || f.value.trim() !== '')))}
                              className={`px-6 py-1.5 rounded text-[13px] font-medium transition-all shadow-sm
                                ${filters.length > 0 && filters.every(f => f.field && f.operator && (['为空', '不为空'].includes(f.operator) || f.value.trim() !== ''))
                                  ? 'bg-[#1677FF] text-white hover:bg-[#4096ff]' 
                                  : 'bg-[#D6E4FF] text-white cursor-not-allowed'}
                              `}
                            >
                              应 用
                            </button>
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
                <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded text-[13px] text-[#D9D9D9] bg-white transition-colors cursor-not-allowed">
                  <Columns size={14} /> 自定义视图 <ChevronDown size={14} />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button className="p-2 border border-gray-200 rounded hover:bg-gray-50 transition-colors">
                  <RotateCw size={15} className="text-gray-600" />
                </button>
                <button className="p-2 border border-gray-200 rounded hover:bg-gray-50 transition-colors">
                  <ListFilter size={15} className="text-gray-600" />
                </button>
                <button className="px-4 py-1.5 bg-[#F5F7FA] text-gray-700 hover:bg-gray-100 border border-gray-200 rounded text-[13px] font-medium transition-colors">
                  添加到评测集
                </button>
                <div className="flex shadow-sm">
                  <button className="px-4 py-1.5 bg-[#1677FF] hover:bg-[#4096ff] text-white rounded-l text-[13px] flex items-center gap-1.5 transition-colors font-medium">
                    + 自动化任务
                  </button>
                  <button className="px-2 py-1.5 bg-[#1677FF] hover:bg-[#4096ff] text-white rounded-r border-l border-blue-400 transition-colors">
                    <ChevronDown size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Trace Table */}
            <div className="flex-1 overflow-auto">
              <table className="w-full text-[13px] text-left border-collapse">
                <thead className="bg-[#FAFAFA] text-gray-500 sticky top-0 z-10 font-medium">
                  <tr className="border-b border-gray-100">
                    <th className="w-12 px-5 py-3"></th>
                    <th className="px-5 py-3 font-medium">TraceID</th>
                    <th className="px-5 py-3 font-medium">Input</th>
                    <th className="px-5 py-3 font-medium">Output</th>
                    <th className="px-5 py-3 font-medium">Tokens</th>
                    <th className="px-5 py-3 font-medium">Latency</th>
                    <th className="px-5 py-3 font-medium">LatencyFirstResp</th>
                    <th className="px-5 py-3 font-medium">StartTime</th>
                    <th className="px-5 py-3 font-medium">Feedback</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 divide-y divide-gray-50">
                  {[
                    { id: '6289f3557...', tokens: '18,734', latency: '49.7...', time: '01-04 11:56:04' },
                    // Repeated rows for demo
                    { id: '739af3557...', tokens: '12,432', latency: '22.1...', time: '01-04 11:55:12' },
                    { id: '828bf3557...', tokens: '8,211', latency: '15.4...', time: '01-04 11:54:30' },
                  ].map((row, i) => (
                    <tr 
                      key={i} 
                      onDoubleClick={() => {
                        setSelectedTrace(row);
                        setDetailOpen(true);
                      }}
                      className="hover:bg-[#F5F7FA] transition-colors group cursor-pointer"
                    >
                      <td className="px-5 py-4">
                        <CheckCircle2 size={16} className="text-[#52C41A]" />
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800">{row.id}</span>
                          <Copy size={13} className="text-gray-300 hover:text-gray-500 cursor-pointer transition-colors" />
                        </div>
                      </td>
                      <td className="px-5 py-4 max-w-[280px]">
                        <div className="truncate text-gray-500 font-mono text-[12px]">
                          {"{\"messages\":[{\"session_id\":\"759135012554..."}
                        </div>
                      </td>
                      <td className="px-5 py-4 max-w-[280px]">
                        <div className="truncate text-gray-500 font-mono text-[12px]">
                          {"{\"choices\":[{\"message\":{\"parts\":[{\"type\":\"te..."}
                        </div>
                      </td>
                      <td className="px-5 py-4 tabular-nums">{row.tokens}</td>
                      <td className="px-5 py-4">
                        <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#F6FFED] border border-[#B7EB8F] rounded text-[#52C41A] text-[12px]">
                          <Clock size={12} />
                          {row.latency}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-gray-400">－</td>
                      <td className="px-5 py-4 tabular-nums text-gray-400 font-mono text-[12px] whitespace-nowrap">{row.time}</td>
                      <td className="px-5 py-4 text-gray-400">－</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Trace Detail Floating Page Overlay */}
            <AnimatePresence>
              {detailOpen && (
                <>
                  {/* Backdrop */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setDetailOpen(false)}
                    className="fixed inset-0 bg-black/40 z-[100] backdrop-blur-[2px]"
                  />
                  
                  {/* Floating Page Panel */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[90%] bg-[#F7F9FC] shadow-[0_20px_50px_rgba(0,0,0,0.3)] z-[110] flex flex-col overflow-hidden rounded-xl border border-white/20"
                  >
                    {/* Detail Header */}
                    <div className="h-[56px] bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                          <BoxIcon size={18} />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-[15px] text-gray-800 leading-tight">AgentExecute</span>
                          <div className="flex items-center gap-3 mt-0.5">
                            <span className="bg-[#E6FFFB] text-[#08979C] text-[11px] px-1.5 py-0 rounded flex items-center gap-1 font-medium">
                              <CheckCircle2 size={10} /> SUCCESS
                            </span>
                            <span className="text-[11px] text-gray-400">78.4s | 18.7k tokens</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-5 text-gray-400">
                        <div className="flex items-center gap-1">
                          <button className="p-1.5 hover:bg-gray-50 rounded transition-colors" title="Expand"><Maximize2 size={16} /></button>
                          <button className="p-1.5 hover:bg-gray-50 rounded transition-colors" title="Share"><Share2 size={16} /></button>
                          <button className="p-1.5 hover:bg-gray-50 rounded transition-colors" title="Copy Link"><Link2 size={16} /></button>
                        </div>
                        <div className="h-4 w-px bg-gray-200" />
                        <div className="flex items-center gap-1">
                          <button className="p-1.5 hover:bg-gray-50 rounded transition-colors"><ChevronLeft size={20} /></button>
                          <button className="p-1.5 hover:bg-gray-50 rounded transition-colors"><ChevronRight size={20} /></button>
                        </div>
                        <X size={22} className="cursor-pointer hover:text-gray-600 ml-2" onClick={() => setDetailOpen(false)} />
                      </div>
                    </div>

                    <div className="flex-1 flex overflow-hidden">
                      {/* Left Panel: Tree & Search */}
                      <div className="w-[300px] border-r border-gray-200 flex flex-col bg-white shrink-0">
                        <div className="p-3 border-b border-gray-100 flex items-center gap-2">
                          <div className="relative flex-1">
                            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input type="text" placeholder="请输入" className="w-full pl-8 pr-3 py-1.5 bg-[#F5F7FA] border-transparent rounded text-[12px] focus:bg-white focus:border-[#1677FF] outline-none transition-all" />
                          </div>
                          <div className="flex items-center gap-1.5">
                            <ChevronDown size={14} className="text-gray-400 cursor-pointer" />
                            <Filter size={14} className="text-gray-400 cursor-pointer" />
                            <RotateCw size={14} className="text-gray-400 cursor-pointer" />
                          </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                          <div className="relative pl-6 before:absolute before:left-2 before:top-2 before:bottom-0 before:w-px before:bg-gray-100">
                            {/* Tree Root */}
                            <div className="flex items-center gap-2 mb-4 group cursor-pointer">
                              <div className="w-4 h-4 bg-blue-500 rounded flex items-center justify-center text-white p-0.5">
                                <BoxIcon size={10} />
                              </div>
                              <span className="text-[13px] font-medium text-blue-600">AgentExecute</span>
                              <span className="text-[11px] text-orange-500 flex items-center gap-1"><Clock size={10} /> 1.31min</span>
                            </div>

                            {/* Level 1 */}
                            <div className="relative pl-6 before:absolute before:left-[-16px] before:top-[-26px] before:w-px before:h-[36px] before:bg-gray-100 after:absolute after:left-[-16px] after:top-[12px] after:w-[12px] after:h-px after:bg-gray-100">
                              <div className="flex items-center gap-2 mb-4 group cursor-pointer">
                                <div className="w-4 h-4 bg-purple-500 rounded flex items-center justify-center text-white p-0.5">
                                  <Zap size={10} />
                                </div>
                                <span className="text-[13px] text-gray-700">invocation</span>
                                <span className="text-[11px] text-orange-500 flex items-center gap-1"><Clock size={10} /> 49.78s</span>
                              </div>

                              {/* Level 2 */}
                              <div className="relative pl-6 before:absolute before:left-[-16px] before:top-[-26px] before:w-px before:h-[36px] before:bg-gray-100 after:absolute after:left-[-16px] after:top-[12px] after:w-[12px] after:h-px after:bg-gray-100">
                                <div className="flex items-center gap-2 mb-4 group cursor-pointer">
                                  <div className="w-4 h-4 border border-purple-300 rounded flex items-center justify-center text-purple-500 p-0.5 bg-purple-50">
                                    <Zap size={10} />
                                  </div>
                                  <span className="text-[13px] text-gray-700">invoke_agent_travel</span>
                                  <span className="text-[11px] text-orange-500 flex items-center gap-1"><Clock size={10} /> 49.78s</span>
                                </div>

                                {/* Level 3: Repeated LLM & Tool calls */}
                                {[1, 2, 3].map((i) => (
                                  <div key={i} className="space-y-4">
                                    <div className="relative pl-6 before:absolute before:left-[-16px] before:top-[-26px] before:w-px before:h-[36px] before:bg-gray-100 after:absolute after:left-[-16px] after:top-[12px] after:w-[12px] after:h-px after:bg-gray-100">
                                      <div className="flex items-center gap-2 group cursor-pointer">
                                        <div className="w-4 h-4 bg-teal-500 rounded flex items-center justify-center text-white p-0.5">
                                          <MessageSquare size={10} />
                                        </div>
                                        <span className="text-[13px] text-gray-700">call_llm</span>
                                        <span className="bg-gray-100 text-gray-500 text-[10px] px-1 rounded">model</span>
                                        <span className="text-[11px] text-gray-400 flex items-center gap-1"><Clock size={10} /> 4.74s</span>
                                        <span className="text-[11px] text-gray-400">1394</span>
                                      </div>
                                    </div>
                                    <div className="relative pl-6 before:absolute before:left-[-16px] before:top-[-26px] before:w-px before:h-[36px] before:bg-gray-100 after:absolute after:left-[-16px] after:top-[12px] after:w-[12px] after:h-px after:bg-gray-100">
                                      <div className="flex items-center gap-2 group cursor-pointer">
                                        <div className="w-4 h-4 bg-indigo-600 rounded flex items-center justify-center text-white p-0.5">
                                          <Play size={10} />
                                        </div>
                                        <span className="text-[13px] text-gray-700 whitespace-nowrap overflow-hidden text-ellipsis max-w-[120px]">execute_tool web_...</span>
                                        <span className="text-[11px] text-gray-400 flex items-center gap-1"><Clock size={10} /> 1.06s</span>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Middle Panel: Workspace */}
                      <div className="flex-1 flex flex-col p-4 overflow-hidden">
                        <div className="bg-white rounded-lg border border-gray-200 flex-1 flex flex-col overflow-hidden shadow-sm">
                          {/* Tab Header */}
                          <div className="px-4 border-b border-gray-100 flex items-center justify-between bg-white shrink-0">
                            <div className="flex items-center gap-8 h-10">
                              {['Run', 'Metadata', 'Feedback'].map(tab => (
                                <button key={tab} className={`text-[13px] font-medium h-full px-1 border-b-2 transition-all ${tab === 'Run' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>{tab}</button>
                              ))}
                            </div>
                            <div className="flex items-center gap-2">
                              <button className="flex items-center gap-1.5 px-3 py-1 border border-gray-200 rounded text-[12px] text-gray-600 hover:bg-gray-50"><MessageSquare size={13} /> 标注数据</button>
                              <div className="flex border border-gray-200 rounded overflow-hidden">
                                <button className="px-3 py-1 text-[12px] text-gray-600 bg-white hover:bg-gray-50">数据回流</button>
                                <div className="w-px bg-gray-200" />
                                <button className="px-1.5 py-1 text-gray-600 bg-white hover:bg-gray-50"><ChevronDown size={14} /></button>
                              </div>
                            </div>
                          </div>

                          {/* Main Content Areas */}
                          <div className="flex-1 overflow-y-auto p-4 space-y-6">
                            {/* Input Section */}
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-gray-800 text-[14px]">Input</span>
                                  <Copy size={14} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                  <span className="text-[12px] text-gray-400 cursor-pointer hover:text-gray-600">Raw</span>
                                </div>
                                <div className="flex rounded bg-gray-100 p-0.5">
                                  <button className="px-3 py-0.5 text-[11px] text-gray-600">TEXT</button>
                                  <button className="px-3 py-0.5 text-[11px] bg-white text-blue-600 rounded shadow-sm">JSON</button>
                                </div>
                              </div>
                              <div className="bg-[#FBFCFE] border border-[#E6F4FF] rounded-lg p-5 font-mono text-[13px] leading-relaxed">
                                <div className="text-gray-400 flex items-center gap-2 mb-1">
                                  <ChevronDown size={14} /> <span>[ 1 Items</span>
                                </div>
                                <div className="pl-4">
                                  <div className="text-[#1677FF] flex items-center gap-2 mb-1">
                                    <ChevronDown size={14} /> <span>0: {'{'} 2 Items</span>
                                  </div>
                                  <div className="pl-6 space-y-1">
                                    <div>
                                      <span className="text-[#A31515]">"type"</span>: <span className="text-[#0451A5]">"text"</span>
                                    </div>
                                    <div className="flex flex-wrap">
                                      <span className="text-[#A31515]">"text"</span>: <span className="text-[#0451A5]">"暑假带孩子去青岛旅游 6 天，既要满足孩子玩海的需求（如石老人海水浴场），又想参观栈桥、八大关等经典景点，如何规划亲子友好型行程？"</span>
                                    </div>
                                  </div>
                                  <div className="text-[#1677FF] mt-1">{'}'}</div>
                                </div>
                                <div className="text-gray-400 mt-1"></div>
                              </div>
                            </div>

                            {/* Output Section */}
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-gray-800 text-[14px]">Output</span>
                                  <Copy size={14} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                  <span className="text-[12px] text-gray-400 cursor-pointer hover:text-gray-600">Raw</span>
                                </div>
                                <div className="flex rounded bg-gray-100 p-0.5">
                                  <button className="px-3 py-0.5 text-[11px] text-gray-600">TEXT</button>
                                  <button className="px-3 py-0.5 text-[11px] bg-white text-blue-600 rounded shadow-sm">JSON</button>
                                </div>
                              </div>
                              <div className="bg-[#FBFCFE] border border-[#E6F4FF] rounded-lg p-5 font-mono text-[13px] leading-relaxed">
                                <div className="text-gray-400 flex items-center gap-2 mb-1">
                                  <ChevronDown size={14} /> <span>[ 1 Items</span>
                                </div>
                                <div className="pl-4">
                                  <div className="text-[#1677FF] flex items-center gap-2 mb-1">
                                    <ChevronDown size={14} /> <span>0: {'{'} 2 Items</span>
                                  </div>
                                  <div className="pl-6 space-y-1">
                                    <div>
                                      <span className="text-[#A31515]">"type"</span>: <span className="text-[#0451A5]">"text"</span>
                                    </div>
                                    <div className="flex flex-wrap">
                                      <span className="text-[#A31515]">"text"</span>: <span className="text-[#0451A5]">"# 青岛6日亲子友好行程规划... ## 第一天：老城区经典游 - 栈桥 (9:00-11:30)，观海听涛，喂海鸥... 下午参观天后宫 (14:00-15:30)，了解妈祖文化..."</span>
                                    </div>
                                  </div>
                                  <div className="text-[#1677FF] mt-1">{'}'}</div>
                                </div>
                                <div className="text-gray-400 mt-1">]</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Panel: Metadata */}
                      <div className="w-[280px] bg-white border-l border-gray-200 p-6 space-y-8 shrink-0">
                        <div>
                          <div className="text-[12px] text-gray-400 mb-2">Status</div>
                          <span className="bg-[#E6FFFB] text-[#08979C] border border-[#B5F5EC] text-[12px] px-2 py-0.5 rounded flex items-center gap-1 w-fit">
                            <CheckCircle2 size={12} /> Success
                          </span>
                        </div>
                        <div>
                          <div className="text-[12px] text-gray-400 mb-2">StatusCode</div>
                          <div className="text-[14px] text-gray-800">-</div>
                        </div>
                        <div>
                          <div className="text-[12px] text-gray-400 mb-2">SpanID</div>
                          <div className="flex items-center gap-2">
                            <span className="text-[14px] text-gray-800 font-mono">29b5fcc6ac2496f3</span>
                            <Copy size={14} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                          </div>
                        </div>
                        <div>
                          <div className="text-[12px] text-gray-400 mb-2">Type</div>
                          <div className="text-[14px] text-gray-800">root</div>
                        </div>
                        <div>
                          <div className="text-[12px] text-gray-400 mb-2">Latency</div>
                          <div className="text-[14px] text-gray-800">78,433ms</div>
                        </div>
                        <div>
                          <div className="text-[12px] text-gray-400 mb-2">StartTime</div>
                          <div className="text-[14px] text-gray-800">2026-01-04 11:55:35</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      );
    }

    return (
      <div className="flex-1 overflow-auto px-6 pb-6 mt-4">
        <div className="bg-white rounded-[4px] shadow-sm flex flex-col min-h-full">
          {/* Tabs */}
          <div className="flex items-center gap-2 p-4 pt-4 border-b border-gray-100">
            <button className={`${activeMenu === '评测集' ? 'bg-[#1677FF] text-white' : 'text-gray-600 hover:bg-gray-50'} px-4 py-1.5 rounded text-[13px] font-medium transition-colors`}>评测集</button>
            <button className="px-4 py-1.5 text-gray-600 hover:bg-gray-50 rounded text-[13px]">评估策略</button>
            <button className="px-4 py-1.5 text-gray-600 hover:bg-gray-50 rounded text-[13px]">实验</button>
          </div>

          {/* Toolbar */}
          <div className="px-4 py-3 flex items-center justify-between mt-2">
            <div className="flex items-center gap-3">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="搜索名称" 
                  className="pl-3 pr-8 py-1.5 border border-gray-200 rounded text-[13px] w-[200px] focus:outline-none focus:border-[#1677FF] placeholder:text-gray-300 transition-colors"
                />
                <Search size={14} className="absolute right-2 top-2.5 text-gray-300" />
              </div>
              <button className="p-2 border border-gray-200 rounded hover:bg-gray-50 transition-colors">
                <RotateCw size={15} className="text-gray-600" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 border border-gray-200 rounded text-[13px] text-gray-600 hover:bg-gray-50 flex items-center gap-1.5 transition-colors">
                <Trash2 size={14} /> 批量删除
              </button>
              <div className="flex shadow-sm">
                <button className="px-3 py-1.5 bg-[#1677FF] hover:bg-[#4096ff] text-white rounded-l text-[13px] flex items-center gap-1.5 transition-colors">
                  <Plus size={16} /> 新建评测集
                </button>
                <button className="px-2 py-1.5 bg-[#1677FF] hover:bg-[#4096ff] text-white rounded-r border-l border-blue-400 transition-colors">
                  <ChevronDown size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="px-4 flex-1 overflow-auto">
            <table className="w-full text-[13px] text-left border-collapse">
              <thead className="bg-[#FAFAFA] text-gray-500 sticky top-0 z-10">
                <tr className="border-b border-gray-100">
                  <th className="px-4 py-3 font-medium">名称</th>
                  <th className="px-4 py-3 font-medium">字段列</th>
                  <th className="px-4 py-3 font-medium px-6 text-center">数据项</th>
                  <th className="px-4 py-3 font-medium">最新版本</th>
                  <th className="px-4 py-3 font-medium">描述</th>
                  <th className="px-4 py-3 font-medium">创建人</th>
                  <th className="px-4 py-3 font-medium">创建时间 <div className="inline-flex flex-col ml-1 opacity-60"><ChevronDown size={8} className="translate-y-1" /><ChevronDown size={8} className="-rotate-180 -translate-y-1" /></div></th>
                  <th className="px-4 py-3 font-medium">更新人</th>
                  <th className="px-4 py-3 font-medium">更新时间 <div className="inline-flex flex-col ml-1 opacity-60"><ChevronDown size={8} className="translate-y-1" /><ChevronDown size={8} className="-rotate-180 -translate-y-1" /></div></th>
                  <th className="px-4 py-3 font-medium">操作</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                {[
                  { id: 1, name: '有sessionid', tags: ['user_pin', 'user_input', 'actual_ou...'], data: 12, version: '0.0.2', desc: '暂无描述', user: 'wangfeiyan.ivy', time: '2026/4/20 15:01:21' },
                  { id: 2, name: '验收1_副本', tags: ['user_pin', 'user_input', 'actual_ou...'], data: 13, version: '0.0.2', desc: '暂无描述', user: 'wangfeiyan.ivy', time: '2026/4/20 11:27:58' },
                  { id: 3, name: '评测集_DeepSeek-V32', tags: ['user_pin', 'user_input', 'actual_ou...'], data: 399, version: '-', desc: '暂无描述', user: 'ext.liuming56', time: '2026/4/16 11:02:46' },
                  { id: 4, name: '自进化', tags: ['user_pin', 'user_input', 'actual_ou...'], data: 100, version: '0.0.1', desc: '暂无描述', user: 'xiqianhui3', time: '2026/4/16 10:25:49' },
                  { id: 5, name: '评测集_JoyAI-LLM-Fla...', tags: ['user_pin', 'user_input', 'actual_ou...'], data: 399, version: '0.0.1', desc: '暂无描述', user: 'baiyang121', time: '2026/4/16 10:25:40' },
                  { id: 6, name: '评测集qw-397B', tags: ['user_pin', 'user_input', 'actual_ou...'], data: 399, version: '0.0.1', desc: '暂无描述', user: 'baiyang121', time: '2026/4/15 22:36:31' }
                ].map((row) => (
                  <tr key={row.id} className="border-b border-gray-50 hover:bg-[#F5F7FA] group transition-colors">
                    <td className="px-4 py-4 text-gray-800 font-medium">{row.name}</td>
                    <td className="px-4 py-4">
                      <div className="flex gap-1.5 flex-wrap">
                        {row.tags.map((tag, i) => (
                          <span key={i} className="px-2 py-0.5 bg-gray-100 rounded text-[11px] text-gray-500 border border-gray-200">{tag}</span>
                        ))}
                        <span className="px-1.5 py-0.5 bg-gray-50 rounded text-[11px] text-gray-400 border border-dotted border-gray-300">+1</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="px-2 py-0.5 bg-[#4096FF] text-white rounded-full text-[11px] shadow-sm">{row.data}</span>
                    </td>
                    <td className="px-4 py-4 text-gray-500 font-medium">{row.version}</td>
                    <td className="px-4 py-4 text-gray-400">{row.desc}</td>
                    <td className="px-4 py-4 text-gray-500">{row.user}</td>
                    <td className="px-4 py-4 text-gray-500 tabular-nums">{row.time}</td>
                    <td className="px-4 py-4 text-gray-500">system</td>
                    <td className="px-4 py-4 text-gray-500 tabular-nums">{row.time}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <button className="text-[#1677FF] hover:text-[#4096ff] transition-colors">详情</button>
                        <button className="text-gray-300 hover:text-gray-600 transition-colors"><MoreHorizontal size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 flex items-center justify-end gap-3 text-[13px] text-gray-500 font-medium">
            <span>共 95 条</span>
            <div className="flex items-center gap-1.5">
              <button className="p-1 hover:bg-gray-100 rounded text-gray-300"><ChevronRight size={14} className="rotate-180" /></button>
              <button className="p-1 hover:bg-gray-100 rounded text-gray-300 -ml-1"><ChevronRight size={14} className="rotate-180" /></button>
              <button className="w-8 h-8 rounded-md bg-[#1677FF] text-white shadow-md">1</button>
              <button className="w-8 h-8 rounded-md hover:bg-gray-50 border border-transparent">2</button>
              <span className="mx-1">...</span>
              <button className="w-8 h-8 rounded-md hover:bg-gray-50 border border-transparent">10</button>
              <button className="p-1 hover:bg-gray-100 rounded text-gray-400"><ChevronRight size={14} /></button>
              <button className="p-1 hover:bg-gray-100 rounded text-gray-400 -ml-1"><ChevronRight size={14} /></button>
            </div>
            <select className="border border-gray-200 rounded px-2 py-1 bg-white outline-none hover:border-gray-300 transition-colors">
              <option>10 条/页</option>
            </select>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-[#F0F2F5] font-sans text-gray-900 selection:bg-blue-100">
      {/* Sidebar */}
      <aside className="w-[200px] bg-white border-r border-gray-200 flex flex-col shrink-0">
        <div className="h-[56px] px-4 flex items-center gap-2 border-b border-gray-100 cursor-pointer" onClick={() => setActiveMenu('评测集')}>
          <div className="w-8 h-8 bg-[#1677FF] rounded-md flex items-center justify-center text-white">
            <Activity size={20} />
          </div>
          <h1 className="font-bold text-[16px] tracking-tight text-gray-800">运营工具平台</h1>
          <ChevronRight size={14} className="ml-auto text-gray-300" />
        </div>

        <nav className="flex-1 overflow-y-auto mt-2">
          <SidebarItem icon={Book} label="知识库" onClick={() => setActiveMenu('知识库')} active={activeMenu === '知识库'} />
          <SidebarItem icon={Users} label="员工管理" onClick={() => setActiveMenu('员工管理')} active={activeMenu === '员工管理'} />
          <SidebarItem icon={Layout} label="模板管理" onClick={() => setActiveMenu('模板管理')} active={activeMenu === '模板管理'} />
          <SidebarItem icon={Cpu} label="技能管理" onClick={() => setActiveMenu('技能管理')} active={activeMenu === '技能管理'} />
          <SidebarItem icon={Box} label="模型管理" onClick={() => setActiveMenu('模型管理')} active={activeMenu === '模型管理'} />
          <SidebarItem icon={Building} label="企业接入" hasSubmenu />
          <SidebarItem icon={Settings} label="系统管理" hasSubmenu />
          
          <SidebarItem 
            icon={BarChart2} 
            label="评测" 
            hasSubmenu 
            isOpen={expandedMenus['评测']} 
            onClick={() => toggleMenu('评测')}
            active={['评测集', '评估策略', '实验', '提示词模板'].includes(activeMenu)}
          >
            <div onClick={() => setActiveMenu('评测集')}><SubItem label="评测集" active={activeMenu === '评测集'} /></div>
            <div onClick={() => setActiveMenu('评估策略')}><SubItem label="评估策略" active={activeMenu === '评估策略'} /></div>
            <div onClick={() => setActiveMenu('实验')}><SubItem label="实验" active={activeMenu === '实验'} /></div>
            <div onClick={() => setActiveMenu('提示词模板')}><SubItem label="提示词模板" active={activeMenu === '提示词模板'} /></div>
          </SidebarItem>

          {/* New Observability Module */}
          <SidebarItem 
            icon={Eye} 
            label="观测" 
            hasSubmenu 
            isOpen={expandedMenus['观测']} 
            onClick={() => toggleMenu('观测')}
            active={['Trace', '统计'].includes(activeMenu)}
          >
            <div onClick={() => setActiveMenu('Trace')}><SubItem label="Trace" active={activeMenu === 'Trace'} /></div>
            <div onClick={() => setActiveMenu('统计')}><SubItem label="统计" active={activeMenu === '统计'} /></div>
          </SidebarItem>
        </nav>

        <div className="p-4 border-t border-gray-100 bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#2F54EB] rounded-full flex items-center justify-center text-white font-medium text-sm">
              Z
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-medium text-gray-700 truncate">zhaonan25</div>
              <div className="text-[11px] text-gray-400">无邮箱</div>
            </div>
            <ChevronRight size={14} className="text-gray-300" />
          </div>
          <div className="text-[10px] text-gray-400 text-center mt-4">版本 v1.0.0</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header Breadcrumb */}
        <header className="h-[48px] bg-[#F0F2F5] flex items-center px-4 gap-2 text-[12px] text-gray-400">
          <Home size={14} />
          <ChevronRight size={14} />
          <span>{['评测集', '评估策略', '实验', '提示词模板'].includes(activeMenu) ? '评测' : activeMenu === 'Trace' || activeMenu === '统计' ? '观测' : '系统'}</span>
          <ChevronRight size={14} />
          <span className="text-gray-700">{activeMenu}</span>
        </header>

        {renderContent()}
      </main>
    </div>
  );
}
