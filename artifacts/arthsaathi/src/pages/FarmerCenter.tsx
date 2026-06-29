import { Leaf, Cloud, Sun, Droplets, TrendingUp } from "lucide-react";

const crops = [
  { name: "Wheat", stage: "Harvesting", progress: 90, color: "#FFC107", planted: "Oct 2024" },
  { name: "Sugarcane", stage: "Growing", progress: 55, color: "#00E676", planted: "Jan 2025" },
  { name: "Tomato", stage: "Seedling", progress: 20, color: "#FF5252", planted: "May 2025" },
];

const subsidies = [
  { name: "PM Kisan Samman Nidhi", amount: "₹6,000/yr", status: "Active", color: "#00E676", nextDate: "July 2025" },
  { name: "Kisan Credit Card", amount: "₹1,60,000", status: "Approved", color: "#00D4FF", nextDate: "Renewable" },
  { name: "PMFBY Crop Insurance", amount: "₹50,000 coverage", status: "Apply Now", color: "#FFC107", nextDate: "June 30, 2025" },
];

const loans = [
  { bank: "SBI Kisan", rate: "7% p.a.", amount: "Up to ₹3L", type: "KCC", color: "#00D4FF" },
  { bank: "NABARD", rate: "4% p.a.", amount: "Up to ₹5L", type: "Agriculture", color: "#00E676" },
  { bank: "Bank of Baroda", rate: "8.5% p.a.", amount: "Up to ₹1L", type: "Crop Loan", color: "#7C4DFF" },
];

const marketPrices = [
  { crop: "Wheat", price: "₹2,200", unit: "/quintal", change: "+2.3%", up: true },
  { crop: "Rice (Basmati)", price: "₹4,800", unit: "/quintal", change: "+1.1%", up: true },
  { crop: "Sugarcane", price: "₹315", unit: "/quintal", change: "-0.5%", up: false },
  { crop: "Tomato", price: "₹28", unit: "/kg", change: "+8.2%", up: true },
  { crop: "Onion", price: "₹22", unit: "/kg", change: "-1.8%", up: false },
  { crop: "Cotton", price: "₹6,100", unit: "/quintal", change: "+3.4%", up: true },
];

const cropCalendar = [
  { month: "Jan", crops: ["Wheat (harvest)", "Mustard"] },
  { month: "Feb", crops: ["Wheat", "Chickpea"] },
  { month: "Mar", crops: ["Rabi harvest", "Sugarcane plant"] },
  { month: "Apr", crops: ["Summer crops", "Sunflower"] },
  { month: "May", crops: ["Kharif prep", "Groundnut"] },
  { month: "Jun", crops: ["Sowing season", "Rice transplant"] },
];

export default function FarmerCenter() {
  return (
    <div className="p-6 max-w-7xl" style={{ color: "white", fontFamily: "Poppins, sans-serif" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(255,193,7,0.2)", border: "1px solid rgba(255,193,7,0.4)" }}>
            <Leaf size={20} className="text-[#FFC107]" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">KRISHI — Farmer Finance</h1>
            <p className="text-white/50 text-sm">Comprehensive agricultural financial support</p>
          </div>
        </div>
        {/* Location & Weather */}
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl text-center"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div className="flex items-center gap-2 text-sm text-white/80 mb-0.5">
              <Sun size={14} className="text-[#FFC107]" /> 28°C
            </div>
            <div className="text-xs text-white/40">Nashik, MH</div>
          </div>
          <div className="p-3 rounded-xl text-center"
            style={{ background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.2)" }}>
            <div className="flex items-center gap-2 text-sm text-[#00D4FF] mb-0.5">
              <Droplets size={14} /> 68%
            </div>
            <div className="text-xs text-white/40">Humidity</div>
          </div>
          <div className="p-3 rounded-xl text-center"
            style={{ background: "rgba(0,230,118,0.08)", border: "1px solid rgba(0,230,118,0.2)" }}>
            <div className="flex items-center gap-2 text-sm text-[#00E676] mb-0.5">
              <Cloud size={14} /> Partly
            </div>
            <div className="text-xs text-white/40">Cloudy</div>
          </div>
        </div>
      </div>

      {/* Crop Calendar */}
      <div className="mb-8 p-5 rounded-2xl"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
        <h2 className="text-white font-semibold mb-4">Crop Calendar 2025</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {cropCalendar.map((m, i) => {
            const isCurrent = i === 4;
            return (
              <div key={m.month} className="p-3 rounded-xl text-center"
                style={isCurrent ? { background: "rgba(255,193,7,0.15)", border: "1.5px solid rgba(255,193,7,0.5)" }
                  : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="font-bold text-sm mb-1.5" style={{ color: isCurrent ? "#FFC107" : "rgba(255,255,255,0.7)" }}>{m.month}</div>
                {m.crops.map(c => (
                  <div key={c} className="text-[10px] text-white/50 leading-snug">{c}</div>
                ))}
                {isCurrent && <div className="text-[10px] text-[#FFC107] font-bold mt-1">NOW</div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Crops */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">Active Crops</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {crops.map(c => (
            <div key={c.name} className="p-5 rounded-2xl"
              style={{ background: `${c.color}08`, border: `1px solid ${c.color}22` }}>
              <div className="flex items-center justify-between mb-3">
                <div className="text-white font-semibold">{c.name}</div>
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                  style={{ background: `${c.color}20`, color: c.color }}>{c.stage}</span>
              </div>
              <div className="mb-2">
                <div className="flex justify-between text-xs text-white/50 mb-1">
                  <span>Growth Stage</span>
                  <span>{c.progress}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10">
                  <div className="h-2.5 rounded-full" style={{ width: `${c.progress}%`, background: c.color, boxShadow: `0 0 6px ${c.color}60` }} />
                </div>
              </div>
              <div className="text-xs text-white/40">Planted: {c.planted}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Subsidies */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Government Subsidies</h2>
          <div className="space-y-3">
            {subsidies.map(s => (
              <div key={s.name} className="p-4 rounded-2xl flex items-center justify-between"
                style={{ background: `${s.color}08`, border: `1px solid ${s.color}22` }}>
                <div>
                  <div className="text-white font-medium text-sm">{s.name}</div>
                  <div className="text-xs text-white/50 mt-0.5">{s.amount} · Next: {s.nextDate}</div>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full font-semibold"
                  style={{ background: `${s.color}20`, color: s.color }}>{s.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Market Prices */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Market Prices (APMC)</h2>
          <div className="space-y-2">
            {marketPrices.map(m => (
              <div key={m.crop} className="flex items-center justify-between p-3 rounded-xl"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <span className="text-white/70 text-sm">{m.crop}</span>
                <div className="flex items-center gap-3">
                  <span className="text-white text-sm font-semibold">{m.price}<span className="text-white/40 font-normal text-xs">{m.unit}</span></span>
                  <span className="text-xs font-semibold flex items-center gap-0.5" style={{ color: m.up ? "#00E676" : "#FF5252" }}>
                    <TrendingUp size={10} style={{ transform: m.up ? "none" : "scaleY(-1)" }} /> {m.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Agricultural Loans */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Agricultural Loan Options</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {loans.map(l => (
            <div key={l.bank} className="p-5 rounded-2xl"
              style={{ background: `${l.color}08`, border: `1px solid ${l.color}22` }}>
              <div className="text-white font-semibold mb-1">{l.bank}</div>
              <div className="text-xs text-white/50 mb-3">{l.type}</div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-white/50">Interest Rate</span>
                  <span className="font-semibold" style={{ color: l.color }}>{l.rate}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/50">Max Amount</span>
                  <span className="text-white font-semibold">{l.amount}</span>
                </div>
              </div>
              <button className="w-full mt-4 py-2 rounded-xl text-xs font-semibold transition-all"
                style={{ background: `${l.color}20`, border: `1px solid ${l.color}40`, color: l.color }}>
                Check Eligibility
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
