import { useEffect, useState } from "react";
import { BarChart3, TrendingUp, Users } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell
} from "recharts";

const growthData = [
  { month: "Jul", users: 3200 }, { month: "Aug", users: 5800 }, { month: "Sep", users: 9100 },
  { month: "Oct", users: 14500 }, { month: "Nov", users: 22000 }, { month: "Dec", users: 31000 },
  { month: "Jan", users: 38500 }, { month: "Feb", users: 44000 }, { month: "Mar", users: 48000 },
  { month: "Apr", users: 50000 },
];

const fraudData = [
  { type: "Fake Loans", count: 4200 }, { type: "KYC Fraud", count: 3100 },
  { type: "Lottery Scam", count: 2400 }, { type: "UPI Fraud", count: 1800 },
  { type: "Phishing", count: 500 },
];

const schemeData = [
  { month: "Jan", schemes: 1200 }, { month: "Feb", schemes: 1800 }, { month: "Mar", schemes: 2600 },
  { month: "Apr", schemes: 3400 }, { month: "May", schemes: 4100 }, { month: "Jun", schemes: 5000 },
];

const occupationData = [
  { name: "Farmers", value: 38, color: "#FFC107" },
  { name: "Teachers", value: 22, color: "#00D4FF" },
  { name: "Gig Workers", value: 18, color: "#7C4DFF" },
  { name: "Students", value: 12, color: "#00E676" },
  { name: "Others", value: 10, color: "#E040FB" },
];

const topStates = [
  { state: "Maharashtra", users: 12400, color: "#00D4FF" },
  { state: "Uttar Pradesh", users: 9800, color: "#7C4DFF" },
  { state: "Bihar", users: 7200, color: "#FFC107" },
  { state: "Tamil Nadu", users: 6100, color: "#00E676" },
  { state: "Rajasthan", users: 5300, color: "#FF5252" },
  { state: "West Bengal", users: 4900, color: "#E040FB" },
];

function AnimatedCounter({ target, prefix = "", suffix = "" }: { target: number; prefix?: string; suffix?: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const step = target / 60;
    let cur = 0;
    const id = setInterval(() => {
      cur = Math.min(cur + step, target);
      setVal(Math.round(cur));
      if (cur >= target) clearInterval(id);
    }, 25);
    return () => clearInterval(id);
  }, [target]);
  return <span>{prefix}{val >= 1000 ? (val >= 10000000 ? `${(val / 10000000).toFixed(1)}Cr` : val >= 100000 ? `${(val / 100000).toFixed(1)}L` : `${(val / 1000).toFixed(0)}K`) : val}{suffix}</span>;
}

export default function ImpactDashboard() {
  return (
    <div className="p-6 max-w-7xl" style={{ color: "white", fontFamily: "Poppins, sans-serif" }}>
      <div className="mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "rgba(0,212,255,0.2)", border: "1px solid rgba(0,212,255,0.4)" }}>
          <BarChart3 size={20} className="text-[#00D4FF]" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Impact Dashboard</h1>
          <p className="text-white/50 text-sm">Real impact on real Indians</p>
        </div>
      </div>

      {/* Hero Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Users Supported", target: 50000, suffix: "+", color: "#00D4FF", icon: Users },
          { label: "Frauds Prevented", target: 12000, suffix: "+", color: "#FF5252", icon: TrendingUp },
          { label: "Schemes Discovered", target: 25000, suffix: "+", color: "#7C4DFF", icon: BarChart3 },
          { label: "Benefits Claimed", target: 50000000, prefix: "₹", suffix: "+", color: "#00E676", icon: TrendingUp },
        ].map(m => (
          <div key={m.label} className="p-6 rounded-2xl text-center"
            style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.03))", border: `1px solid ${m.color}22` }}>
            <div className="text-3xl md:text-4xl font-black mb-2" style={{ color: m.color }}>
              <AnimatedCounter target={m.target} prefix={m.prefix} suffix={m.suffix} />
            </div>
            <div className="text-white/55 text-xs">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Platform Growth */}
        <div className="p-6 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Platform Growth</h2>
            <span className="text-xs text-[#00D4FF] font-semibold">50,000 users</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={growthData}>
              <defs>
                <linearGradient id="usersGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#00D4FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: "#0d1545", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }}
                formatter={(v: number) => [v.toLocaleString(), "Users"]} />
              <Area type="monotone" dataKey="users" stroke="#00D4FF" strokeWidth={2} fill="url(#usersGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Fraud Prevention */}
        <div className="p-6 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h2 className="text-white font-semibold mb-4">Frauds Prevented by Type</h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={fraudData} layout="vertical" barSize={18}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="type" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} width={90} />
              <Tooltip contentStyle={{ background: "#0d1545", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }} />
              <Bar dataKey="count" radius={[0, 8, 8, 0]} fill="#FF5252" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Scheme Adoption */}
        <div className="lg:col-span-2 p-6 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h2 className="text-white font-semibold mb-4">Scheme Adoption Rate</h2>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={schemeData}>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: "#0d1545", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }}
                formatter={(v: number) => [v.toLocaleString(), "Schemes"]} />
              <Line type="monotone" dataKey="schemes" stroke="#7C4DFF" strokeWidth={2.5} dot={{ fill: "#7C4DFF", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* User Distribution */}
        <div className="p-6 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h2 className="text-white font-semibold mb-4">By Occupation</h2>
          <ResponsiveContainer width="100%" height={130}>
            <PieChart>
              <Pie data={occupationData} cx="50%" cy="50%" outerRadius={55} dataKey="value" paddingAngle={3}>
                {occupationData.map((e, i) => <Cell key={i} fill={e.color} stroke="none" />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5">
            {occupationData.map(d => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                  <span className="text-white/60">{d.name}</span>
                </div>
                <span className="text-white font-semibold">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top States */}
      <div className="p-6 rounded-2xl"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
        <h2 className="text-white font-semibold mb-4">Top States by User Count</h2>
        <div className="space-y-3">
          {topStates.map(s => (
            <div key={s.state} className="flex items-center gap-4">
              <div className="w-28 text-sm text-white/70">{s.state}</div>
              <div className="flex-1 h-3 rounded-full bg-white/10">
                <div className="h-3 rounded-full"
                  style={{ width: `${(s.users / 12400) * 100}%`, background: s.color, boxShadow: `0 0 6px ${s.color}60` }} />
              </div>
              <div className="w-16 text-right text-sm font-semibold" style={{ color: s.color }}>{s.users.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
