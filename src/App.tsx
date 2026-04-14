/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Shield, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Terminal, 
  BarChart3, 
  Zap, 
  Search,
  Lock,
  Cpu,
  Globe,
  RefreshCw
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, Badge, Button, cn } from './components/UI';
import { analyzeThreat } from './services/aiService';

// --- Mock Data ---
const ATTACK_DISTRIBUTION = [
  { name: 'Normal', value: 65, color: '#10b981' },
  { name: 'DoS', value: 12, color: '#ef4444' },
  { name: 'Fuzzers', value: 8, color: '#f59e0b' },
  { name: 'Exploits', value: 7, color: '#f97316' },
  { name: 'Recon', value: 5, color: '#3b82f6' },
  { name: 'Others', value: 3, color: '#8b5cf6' },
];

const TRAFFIC_HISTORY = Array.from({ length: 20 }).map((_, i) => ({
  time: i,
  packets: Math.floor(Math.random() * 500) + 200,
  threats: Math.floor(Math.random() * 5),
}));

const INITIAL_ALERTS = [
  { id: '1', time: '19:24:01', type: 'DoS Attempt', severity: 'CRITICAL', source: '192.168.1.45', status: 'Blocked' },
  { id: '2', time: '19:22:15', type: 'Port Scan', severity: 'HIGH', source: '45.23.11.2', status: 'Flagged' },
  { id: '3', time: '19:15:44', type: 'Normal Traffic', severity: 'LOW', source: '10.0.0.12', status: 'Allowed' },
  { id: '4', time: '19:10:02', type: 'Brute Force', severity: 'HIGH', source: '182.11.4.99', status: 'Blocked' },
];

export default function App() {
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [scanning, setScanning] = useState(false);
  const [logInput, setLogInput] = useState('');
  const [aiResult, setAiResult] = useState<any>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [stats, setStats] = useState({
    totalTraffic: 124502,
    threatsDetected: 142,
    accuracy: 97.3,
    uptime: '99.9%'
  });

  // Simulate real-time traffic
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        totalTraffic: prev.totalTraffic + Math.floor(Math.random() * 10)
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      const newAlert = {
        id: Date.now().toString(),
        time: new Date().toLocaleTimeString(),
        type: Math.random() > 0.7 ? 'Suspicious Activity' : 'Normal Traffic',
        severity: Math.random() > 0.7 ? 'HIGH' : 'LOW' as any,
        source: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.1.1`,
        status: 'Analyzed'
      };
      setAlerts(prev => [newAlert, ...prev.slice(0, 9)]);
      setScanning(false);
    }, 2000);
  };

  const handleAiAnalyze = async () => {
    if (!logInput.trim()) return;
    setAnalyzing(true);
    const result = await analyzeThreat(logInput);
    setAiResult(result);
    setAnalyzing(false);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/20">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">CyberGuard AI</h1>
            <p className="text-slate-400 text-sm">Threat Detection & Network Analysis System</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs font-medium text-emerald-500 uppercase tracking-wider">System Active</span>
          </div>
          <Button variant="outline" onClick={() => window.location.reload()}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Traffic', value: stats.totalTraffic.toLocaleString(), icon: Globe, color: 'text-blue-500' },
          { label: 'Threats Blocked', value: stats.threatsDetected, icon: AlertTriangle, color: 'text-red-500' },
          { label: 'Model Accuracy', value: `${stats.accuracy}%`, icon: Zap, color: 'text-yellow-500' },
          { label: 'System Uptime', value: stats.uptime, icon: Activity, color: 'text-emerald-500' },
        ].map((stat, i) => (
          <Card key={i} className="flex items-center gap-4">
            <div className={cn("p-3 rounded-lg bg-slate-800", stat.color)}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Charts */}
        <div className="lg:col-span-2 space-y-8">
          <Card id="traffic-chart">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-500" />
                Network Traffic Analysis
              </h3>
              <select className="bg-slate-800 border-none rounded-md text-xs px-2 py-1 focus:ring-1 focus:ring-blue-500">
                <option>Last 24 Hours</option>
                <option>Last 7 Days</option>
              </select>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={TRAFFIC_HISTORY}>
                  <defs>
                    <linearGradient id="colorPackets" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="time" hide />
                  <YAxis stroke="#475569" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                    itemStyle={{ color: '#f8fafc' }}
                  />
                  <Area type="monotone" dataKey="packets" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPackets)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card id="attack-dist">
              <h3 className="font-semibold mb-6 flex items-center gap-2">
                <Zap className="w-5 h-5 text-orange-500" />
                Attack Distribution
              </h3>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={ATTACK_DISTRIBUTION}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {ATTACK_DISTRIBUTION.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {ATTACK_DISTRIBUTION.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-slate-400">{item.name}</span>
                    <span className="font-medium">{item.value}%</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card id="ai-scanner">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-purple-500" />
                AI Log Analyzer
              </h3>
              <p className="text-xs text-slate-400 mb-4">Paste network logs here for instant AI-powered threat assessment.</p>
              <textarea 
                className="w-full h-32 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono focus:ring-1 focus:ring-purple-500 outline-none resize-none"
                placeholder="192.168.1.1 - - [13/Apr/2026:19:26:01] 'GET /admin HTTP/1.1' 401..."
                value={logInput}
                onChange={(e) => setLogInput(e.target.value)}
              />
              <Button 
                className="w-full mt-4 bg-purple-600 hover:bg-purple-500"
                onClick={handleAiAnalyze}
                disabled={analyzing || !logInput}
              >
                {analyzing ? (
                  <RefreshCw className="w-4 h-4 animate-spin mr-2" />
                ) : (
                  <Search className="w-4 h-4 mr-2" />
                )}
                Analyze with Gemini
              </Button>

              <AnimatePresence>
                {aiResult && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "mt-4 p-3 rounded-lg border",
                      aiResult.severity === 'CRITICAL' ? 'bg-red-500/10 border-red-500/20' : 'bg-slate-800/50 border-slate-700'
                    )}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold uppercase">{aiResult.attack_type}</span>
                      <Badge variant={aiResult.severity.toLowerCase() as any}>{aiResult.severity}</Badge>
                    </div>
                    <p className="text-[10px] text-slate-300 mb-2 leading-relaxed">{aiResult.description}</p>
                    <div className="flex items-center gap-1 text-[10px] text-blue-400 font-medium">
                      <Lock className="w-3 h-3" />
                      {aiResult.recommendation}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </div>
        </div>

        {/* Right Column: Alerts & Controls */}
        <div className="space-y-8">
          <Card id="alert-feed" className="flex flex-col h-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold flex items-center gap-2">
                <Terminal className="w-5 h-5 text-red-500" />
                Live Threat Feed
              </h3>
              <Button 
                variant="outline" 
                className="text-[10px] px-2 py-1 h-auto"
                onClick={handleScan}
                disabled={scanning}
              >
                {scanning ? 'Scanning...' : 'Scan Traffic'}
              </Button>
            </div>
            
            <div className="space-y-4 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
              <AnimatePresence mode="popLayout">
                {alerts.map((alert) => (
                  <motion.div
                    key={alert.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-3 bg-slate-800/30 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          alert.severity === 'CRITICAL' ? 'bg-red-500' : 
                          alert.severity === 'HIGH' ? 'bg-orange-500' : 'bg-emerald-500'
                        )} />
                        <span className="text-xs font-bold">{alert.type}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono">{alert.time}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="text-[10px] text-slate-400 font-mono">
                        SRC: <span className="text-slate-200">{alert.source}</span>
                      </div>
                      <Badge variant={alert.severity.toLowerCase() as any} className="text-[9px] px-1.5">
                        {alert.status}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            <div className="mt-auto pt-6 border-t border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Total Events: {alerts.length}</span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-emerald-500" />
                  All systems nominal
                </span>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 border-none text-white overflow-hidden relative">
            <div className="relative z-10">
              <h3 className="font-bold text-lg mb-2">Project Documentation</h3>
              <p className="text-blue-100 text-xs mb-4 leading-relaxed">
                This system implements a Dual-Model Pipeline: Random Forest for classification and Isolation Forest for anomaly detection.
              </p>
              <Button className="bg-white text-blue-600 hover:bg-blue-50 w-full text-sm">
                View Full Guide
              </Button>
            </div>
            <Shield className="absolute -bottom-4 -right-4 w-32 h-32 text-white/10 rotate-12" />
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="pt-8 border-t border-slate-800 text-center">
        <p className="text-slate-500 text-xs">
          Built for Student Project Portfolio • AI-Powered Cybersecurity Threat Detection System • 2026
        </p>
      </footer>
    </div>
  );
}
