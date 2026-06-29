import { PiggyBank, TrendingUp, Target, Plus, ArrowUpRight } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const savingsData = [
  { month: "Jan", savings: 4500 }, { month: "Feb", savings: 5200 }, { month: "Mar", savings: 4800 },
  { month: "Apr", savings: 6100 }, { month: "May", savings: 5900 }, { month: "Jun", savings: 7200 },
];

const budgetData = [
  { name: "Rent", value: 10000, color: "#7C4DFF" },
  { name: "Food", value: 6000, color: "#00D4FF" },
  { name: "Transport", value: 3000, color: "#FFC107" },
  { name: "Savings", value: 7200, color: "#00E676" },
  { name: "Other", value: 5800, color: "#E040FB" },
];

const goals = [
  { label: "Emergency Fund", current: 45000, target: 100000, color: "#00D4FF", monthly: 3000 },
  { label: "House Down Payment", current: 120000, target: 500000, color: "#7C4DFF", monthly: 5000 },
  { label: "Education Fund", current: 18000, target: 80000, color: "#FFC107", monthly: 2000 },
];

const recommendations = [
  { title: "Increase SIP by ₹500", desc: "Small increase now saves ₹1.2L extra by 2030 via compounding.", impact: "+₹1.2L", color: "#00E676" },
  { title: "Reduce Food Expenses 10%", desc: "Cutting ₹600/month adds ₹7,200/year to your emergency fund.", impact: "+₹7,200/yr", color: "#00D4FF" },
  { title: "Open RD for Emergency Fund", desc: "Recurring Deposit at 7.1% p.a. gets you to ₹1L in 18 months.", impact: "18 months", color: "#7C4DFF" },
];

export default function SavingsPlanner() {
  return (
    <div className="p-6 max-w-7xl" style={{ color: "white", fontFamily: "Poppins, sans-serif" }}>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(0,230,118,0.2)", border: "1px solid rgba(0,230,118,0.4)" }}>
              <PiggyBank size={20} className="text-[#00E676]" />
            </div>
            <h1 className="text-3xl font-bold text-white">NIDHI — Savings Planner</h1>
          </div>
          <p className="text-white/50 text-sm ml-13">AI-powered budgeting and savings optimization</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
          style={{ background: "linear-gradient(135deg, #00E676, #00BCD4)" }}>
          <Plus size={16} /> Add Expense
        </button>
      </div>

      {/* Income / Expense Summary */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Monthly Income", value: "₹32,000", color: "#00E676", sub: "+5% vs last month" },
          { label: "Total Expenses", value: "₹24,800", color: "#FF5252", sub: "-3% vs last month" },
          { label: "Net Savings", value: "₹7,200", color: "#00D4FF", sub: "22.5% savings rate" },
        ].map(s => (
          <div key={s.label} className="p-5 rounded-2xl"
            style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${s.color}22` }}>
            <div className="text-white/50 text-xs mb-2">{s.label}</div>
            <div className="text-3xl font-black" style={{ color: s.color }}>{s.value}</div>
            <div className="flex items-center gap-1 mt-1 text-xs text-white/40">
              <ArrowUpRight size={12} style={{ color: s.color }} /> {s.sub}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Budget Donut */}
        <div className="p-6 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h2 className="text-white font-semibold mb-4">Budget Breakdown</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={budgetData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                {budgetData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "#0d1545", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }}
                formatter={(v: number) => [`₹${v.toLocaleString()}`, ""]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {budgetData.map(d => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  <span className="text-white/60">{d.name}</span>
                </div>
                <span className="text-white font-medium">₹{d.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Savings Trend */}
        <div className="lg:col-span-2 p-6 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Savings Trend</h2>
            <div className="flex items-center gap-1 text-[#00E676] text-sm font-semibold">
              <TrendingUp size={14} /> +18.6% this period
            </div>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={savingsData}>
              <defs>
                <linearGradient id="savGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00E676" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#00E676" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: "#0d1545", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }}
                formatter={(v: number) => [`₹${v.toLocaleString()}`, "Savings"]} />
              <Area type="monotone" dataKey="savings" stroke="#00E676" strokeWidth={2} fill="url(#savGrad2)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Emergency Fund */}
      <div className="mb-8 p-6 rounded-2xl"
        style={{ background: "linear-gradient(135deg, rgba(0,212,255,0.06), rgba(124,77,255,0.06))", border: "1px solid rgba(0,212,255,0.2)" }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-white font-semibold">Emergency Fund Tracker</h2>
            <div className="text-white/50 text-sm mt-0.5">Target: 3 months of expenses (₹1,00,000)</div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-[#00D4FF]">₹45,000</div>
            <div className="text-xs text-white/40">45% complete</div>
          </div>
        </div>
        <div className="h-4 rounded-full bg-white/10 mb-2">
          <div className="h-4 rounded-full relative overflow-hidden" style={{ width: "45%", background: "linear-gradient(90deg, #00D4FF, #7C4DFF)", boxShadow: "0 0 12px rgba(0,212,255,0.5)" }}>
            <div className="absolute inset-0 animate-pulse opacity-30" style={{ background: "linear-gradient(90deg, transparent, white, transparent)" }} />
          </div>
        </div>
        <div className="text-xs text-white/40">₹55,000 remaining · On track to reach goal by September 2025</div>
      </div>

      {/* Goals */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Savings Goals</h2>
          <button className="flex items-center gap-1.5 text-[#00D4FF] text-sm hover:opacity-80">
            <Plus size={14} /> Add Goal
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {goals.map(g => {
            const pct = Math.round((g.current / g.target) * 100);
            return (
              <div key={g.label} className="p-5 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${g.color}22` }}>
                <div className="flex items-center gap-2 mb-3">
                  <Target size={16} style={{ color: g.color }} />
                  <span className="text-white font-semibold text-sm">{g.label}</span>
                </div>
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-white/50 mb-1.5">
                    <span>₹{g.current.toLocaleString()}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/10">
                    <div className="h-2.5 rounded-full" style={{ width: `${pct}%`, background: g.color, boxShadow: `0 0 8px ${g.color}60` }} />
                  </div>
                  <div className="text-xs text-white/40 mt-1">Goal: ₹{g.target.toLocaleString()}</div>
                </div>
                <div className="text-xs text-white/50">Monthly: <span className="font-semibold" style={{ color: g.color }}>₹{g.monthly.toLocaleString()}</span></div>
              </div>
            );
          })}
        </div>
      </div>

      {/* NIDHI Recommendations */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">NIDHI AI Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendations.map(r => (
            <div key={r.title} className="p-5 rounded-2xl"
              style={{ background: `${r.color}08`, border: `1px solid ${r.color}22` }}>
              <div className="text-white font-semibold text-sm mb-1">{r.title}</div>
              <p className="text-white/60 text-xs leading-relaxed mb-3">{r.desc}</p>
              <div className="text-sm font-bold" style={{ color: r.color }}>{r.impact}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
