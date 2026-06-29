import { useState } from "react";
import { Link } from "wouter";
import { Bell, Shield, Compass, PiggyBank, TrendingUp, BookOpen, Leaf, Zap, ArrowUpRight, CheckCircle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import CircularProgress from "@/components/CircularProgress";

const scores = [
  { label: "Financial Health", value: 78, color: "#00D4FF", sub: "Good" },
  { label: "Savings Score", value: 82, color: "#00E676", sub: "Excellent" },
  { label: "Fraud Safety", value: 95, color: "#7C4DFF", sub: "Very Safe" },
  { label: "Literacy Score", value: 68, color: "#FFC107", sub: "Improving" },
];

const quickActions = [
  { label: "Check Fraud", icon: Shield, href: "/fraud", color: "#FF5252" },
  { label: "Find Schemes", icon: Compass, href: "/schemes", color: "#7C4DFF" },
  { label: "Plan Savings", icon: PiggyBank, href: "/savings", color: "#00E676" },
  { label: "Get Advice", icon: TrendingUp, href: "/investment", color: "#00D4FF" },
  { label: "Learn Finance", icon: BookOpen, href: "/academy", color: "#FFC107" },
  { label: "Farm Finance", icon: Leaf, href: "/farmer", color: "#00BCD4" },
];

const savingsData = [
  { month: "Jan", savings: 4500 }, { month: "Feb", savings: 5200 }, { month: "Mar", savings: 4800 },
  { month: "Apr", savings: 6100 }, { month: "May", savings: 5900 }, { month: "Jun", savings: 7200 },
];

const insights = [
  { agent: "RAKSHAK", color: "#FF5252", text: "3 suspicious UPI requests blocked this month. Your Fraud Safety score is excellent.", icon: Shield },
  { agent: "NIDHI", color: "#00E676", text: "You saved ₹3,200 more than last month. On track for ₹1L emergency fund by September.", icon: PiggyBank },
  { agent: "DISHA", color: "#7C4DFF", text: "New scheme alert: PM SVANidhi — You may qualify for ₹50,000 micro-enterprise loan.", icon: Compass },
];

const goals = [
  { label: "Emergency Fund", current: 45000, target: 100000, color: "#00D4FF" },
  { label: "House Down Payment", current: 120000, target: 500000, color: "#7C4DFF" },
];

export default function Dashboard() {
  return (
    <div className="p-6 max-w-7xl" style={{ color: "white", fontFamily: "Poppins, sans-serif" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Namaste Muskaan 👋</h1>
          <p className="text-white/50 text-sm mt-1">Sunday, 22 June 2025 · School Teacher, Mumbai</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
            style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.3)", color: "#00D4FF" }}>
            <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse" />
            Hindi · हिन्दी
          </div>
          <button className="w-10 h-10 rounded-full flex items-center justify-center relative"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <Bell size={18} className="text-white/70" />
            <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#FF5252]" />
          </button>
        </div>
      </div>

      {/* Score Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {scores.map(s => (
          <div key={s.label} className="p-6 rounded-2xl flex flex-col items-center gap-3 transition-all hover:scale-105"
            style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${s.color}22`, backdropFilter: "blur(10px)" }}>
            <CircularProgress value={s.value} size={100} strokeWidth={8} color={s.color} />
            <div className="text-center">
              <div className="text-white font-semibold text-sm">{s.label}</div>
              <div className="text-xs mt-0.5" style={{ color: s.color }}>{s.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {quickActions.map(a => (
            <Link key={a.label} href={a.href}>
              <div className="flex flex-col items-center gap-2 p-4 rounded-2xl cursor-pointer transition-all hover:scale-105"
                style={{ background: `${a.color}0d`, border: `1px solid ${a.color}22` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${a.color}22` }}>
                  <a.icon size={18} style={{ color: a.color }} />
                </div>
                <span className="text-xs text-white/70 font-medium text-center">{a.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Savings Chart */}
        <div className="md:col-span-2 p-6 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-white font-semibold">Monthly Savings</h2>
              <p className="text-white/40 text-xs mt-0.5">Last 6 months</p>
            </div>
            <div className="flex items-center gap-1 text-[#00E676] text-sm font-semibold">
              <ArrowUpRight size={16} /> +18.6%
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={savingsData}>
              <defs>
                <linearGradient id="savGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#00D4FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: "#0d1545", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }}
                formatter={(v: number) => [`₹${v.toLocaleString()}`, "Savings"]} />
              <Area type="monotone" dataKey="savings" stroke="#00D4FF" strokeWidth={2} fill="url(#savGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Goals */}
        <div className="p-6 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h2 className="text-white font-semibold mb-4">Active Goals</h2>
          <div className="space-y-4">
            {goals.map(g => {
              const pct = Math.round((g.current / g.target) * 100);
              return (
                <div key={g.label}>
                  <div className="flex justify-between text-xs text-white/60 mb-1.5">
                    <span>{g.label}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full transition-all"
                      style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${g.color}, ${g.color}99)`, boxShadow: `0 0 8px ${g.color}60` }} />
                  </div>
                  <div className="flex justify-between text-xs text-white/40 mt-1">
                    <span>₹{g.current.toLocaleString()}</span>
                    <span>₹{g.target.toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">AI Agent Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {insights.map(ins => (
            <div key={ins.agent} className="p-5 rounded-2xl"
              style={{ background: `${ins.color}0a`, border: `1px solid ${ins.color}22` }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: `${ins.color}22` }}>
                  <ins.icon size={14} style={{ color: ins.color }} />
                </div>
                <div className="text-xs font-bold" style={{ color: ins.color }}>{ins.agent}</div>
                <div className="ml-auto flex items-center gap-1 text-[#00E676]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" />
                </div>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">{ins.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
