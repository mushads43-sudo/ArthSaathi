import { useState } from "react";
import { TrendingUp, AlertTriangle } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from "recharts";

const profiles = [
  { label: "Conservative", color: "#00D4FF", desc: "Capital preservation, low risk" },
  { label: "Moderate", color: "#7C4DFF", desc: "Balanced growth and safety" },
  { label: "Aggressive", color: "#FF5252", desc: "High growth, higher risk" },
];

const portfolios: Record<string, Array<{ name: string; value: number; color: string; returns: string; risk: string; min: string }>> = {
  Conservative: [
    { name: "Fixed Deposits", value: 45, color: "#00D4FF", returns: "6.5–7.5% p.a.", risk: "Very Low", min: "₹1,000" },
    { name: "Government Bonds", value: 30, color: "#00E676", returns: "7–8% p.a.", risk: "Very Low", min: "₹1,000" },
    { name: "Liquid Funds", value: 15, color: "#FFC107", returns: "5–6% p.a.", risk: "Low", min: "₹500" },
    { name: "Large Cap MF", value: 10, color: "#7C4DFF", returns: "10–12% p.a.", risk: "Low-Med", min: "₹500" },
  ],
  Moderate: [
    { name: "Fixed Deposits", value: 30, color: "#00D4FF", returns: "6.5–7.5% p.a.", risk: "Very Low", min: "₹1,000" },
    { name: "Mutual Funds", value: 35, color: "#7C4DFF", returns: "12–15% p.a.", risk: "Medium", min: "₹500" },
    { name: "Index Funds", value: 20, color: "#00E676", returns: "11–14% p.a.", risk: "Low-Med", min: "₹100" },
    { name: "Government Bonds", value: 15, color: "#FFC107", returns: "7–8% p.a.", risk: "Very Low", min: "₹1,000" },
  ],
  Aggressive: [
    { name: "Small Cap MF", value: 35, color: "#FF5252", returns: "15–20% p.a.", risk: "High", min: "₹500" },
    { name: "Mid Cap MF", value: 30, color: "#E040FB", returns: "13–18% p.a.", risk: "High", min: "₹500" },
    { name: "Index Funds", value: 25, color: "#7C4DFF", returns: "11–14% p.a.", risk: "Low-Med", min: "₹100" },
    { name: "Fixed Deposits", value: 10, color: "#00D4FF", returns: "6.5–7.5% p.a.", risk: "Very Low", min: "₹1,000" },
  ],
};

function sipProjection(monthly: number) {
  const r = 0.12 / 12;
  const calc = (n: number) => monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  return [
    { period: "5 yrs", value: Math.round(calc(60)) },
    { period: "10 yrs", value: Math.round(calc(120)) },
    { period: "20 yrs", value: Math.round(calc(240)) },
  ];
}

export default function InvestmentGuide() {
  const [profile, setProfile] = useState("Moderate");
  const [sip, setSip] = useState(2000);
  const portfolio = portfolios[profile];
  const projection = sipProjection(sip);

  return (
    <div className="p-6 max-w-7xl" style={{ color: "white", fontFamily: "Poppins, sans-serif" }}>
      <div className="mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "rgba(224,64,251,0.2)", border: "1px solid rgba(224,64,251,0.4)" }}>
          <TrendingUp size={20} className="text-[#E040FB]" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">SETU — Investment Guidance</h1>
          <p className="text-white/50 text-sm">Risk-profiled investment recommendations</p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mb-6 p-4 rounded-2xl flex items-start gap-3"
        style={{ background: "rgba(255,193,7,0.06)", border: "1px solid rgba(255,193,7,0.25)" }}>
        <AlertTriangle size={16} className="text-[#FFC107] flex-shrink-0 mt-0.5" />
        <p className="text-white/60 text-xs leading-relaxed">
          <span className="text-[#FFC107] font-semibold">Educational Guidance Only.</span> ArthSaathi is not a SEBI-registered investment advisor. This information is for educational purposes only and does not constitute investment advice. Please consult a registered financial advisor before investing.
        </p>
      </div>

      {/* Risk Profile Toggle */}
      <div className="mb-8">
        <div className="text-white font-semibold mb-3">Your Risk Profile</div>
        <div className="flex gap-3 flex-wrap">
          {profiles.map(p => (
            <button key={p.label} onClick={() => setProfile(p.label)}
              className="flex-1 min-w-32 p-4 rounded-2xl text-left transition-all"
              style={profile === p.label
                ? { background: `${p.color}15`, border: `2px solid ${p.color}`, color: "white" }
                : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)" }}>
              <div className="font-bold text-sm" style={profile === p.label ? { color: p.color } : {}}>{p.label}</div>
              <div className="text-xs text-white/40 mt-0.5">{p.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Portfolio Donut */}
        <div className="p-6 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h2 className="text-white font-semibold mb-4">Recommended Portfolio</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={portfolio} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={3}>
                {portfolio.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "#0d1545", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }}
                formatter={(v: number) => [`${v}%`, ""]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {portfolio.map(d => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  <span className="text-white/70">{d.name}</span>
                </div>
                <span className="text-white font-semibold">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* SIP Calculator */}
        <div className="p-6 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h2 className="text-white font-semibold mb-2">SIP Calculator</h2>
          <div className="text-xs text-white/40 mb-4">Monthly investment @12% p.a. projected returns</div>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-white/60">Monthly SIP Amount</span>
              <span className="text-white font-bold">₹{sip.toLocaleString()}</span>
            </div>
            <input type="range" min={500} max={20000} step={500} value={sip}
              onChange={e => setSip(Number(e.target.value))}
              className="w-full h-2 rounded-full appearance-none cursor-pointer"
              style={{ background: `linear-gradient(90deg, #7C4DFF ${(sip - 500) / 195}%, rgba(255,255,255,0.1) 0%)` }} />
            <div className="flex justify-between text-xs text-white/30 mt-1">
              <span>₹500</span><span>₹20,000</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={projection} barSize={40}>
              <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: "#0d1545", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }}
                formatter={(v: number) => [`₹${v.toLocaleString()}`, "Value"]} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}
                fill="url(#barGrad)" />
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C4DFF" />
                  <stop offset="100%" stopColor="#00D4FF" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Investment Options */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Recommended Options for {profile} Profile</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {portfolio.map(p => (
            <div key={p.name} className="p-5 rounded-2xl flex items-center gap-4"
              style={{ background: `${p.color}08`, border: `1px solid ${p.color}22` }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${p.color}20` }}>
                <TrendingUp size={20} style={{ color: p.color }} />
              </div>
              <div className="flex-1">
                <div className="text-white font-semibold text-sm">{p.name}</div>
                <div className="text-xs text-white/50 mt-0.5">Returns: {p.returns}</div>
              </div>
              <div className="text-right">
                <div className="text-xs px-2 py-0.5 rounded-full mb-1 font-semibold"
                  style={{ background: `${p.color}20`, color: p.color }}>{p.risk}</div>
                <div className="text-xs text-white/40">Min: {p.min}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
