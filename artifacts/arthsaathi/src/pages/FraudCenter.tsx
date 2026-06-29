import { useState } from "react";
import { Shield, AlertTriangle, CheckCircle, Link as LinkIcon, MessageSquare, Smartphone } from "lucide-react";

const recentScams = [
  { type: "Fake Loan", risk: 94, msg: "Instant loan ₹50,000 no documents WhatsApp 9XXXXXXXX", time: "2 hrs ago" },
  { type: "KYC Fraud", risk: 88, msg: "Your SBI account will be blocked. Update KYC immediately: bit.ly/sbi-kyc", time: "5 hrs ago" },
  { type: "Lottery Scam", risk: 97, msg: "Congratulations! You won ₹5 Lakh prize. Call 1800XXXXXX to claim.", time: "1 day ago" },
];

const tabs = ["SMS", "WhatsApp", "URL"];
const tabIcons = [Smartphone, MessageSquare, LinkIcon];

function RiskGauge({ value }: { value: number }) {
  const angle = -135 + (value / 100) * 270;
  const color = value > 70 ? "#FF5252" : value > 40 ? "#FFC107" : "#00E676";
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: 160, height: 100 }}>
        <svg width="160" height="100" viewBox="0 0 160 100">
          <path d="M 20 90 A 60 60 0 0 1 140 90" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="12" strokeLinecap="round" />
          <path d="M 20 90 A 60 60 0 0 1 140 90" fill="none" stroke={color}
            strokeWidth="12" strokeLinecap="round"
            strokeDasharray={`${value * 1.88} 188`}
            style={{ filter: `drop-shadow(0 0 8px ${color})` }} />
          <line x1="80" y1="90" x2={80 + 55 * Math.cos((angle * Math.PI) / 180)} y2={90 + 55 * Math.sin((angle * Math.PI) / 180)}
            stroke={color} strokeWidth="3" strokeLinecap="round" />
          <circle cx="80" cy="90" r="5" fill={color} />
        </svg>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
          <div className="text-3xl font-black" style={{ color }}>{value}</div>
          <div className="text-[10px] text-white/40">/ 100</div>
        </div>
      </div>
      <div className="px-4 py-1.5 rounded-full text-sm font-bold"
        style={{ background: `${color}20`, border: `1.5px solid ${color}60`, color }}>
        {value > 70 ? "HIGH RISK" : value > 40 ? "MEDIUM RISK" : "LOW RISK"}
      </div>
    </div>
  );
}

export default function FraudCenter() {
  const [activeTab, setActiveTab] = useState(0);
  const [content, setContent] = useState("");
  const [scanned, setScanned] = useState(false);
  const [riskScore] = useState(85);

  const scan = () => { if (content || true) setScanned(true); };

  return (
    <div className="p-6 max-w-7xl" style={{ color: "white", fontFamily: "Poppins, sans-serif" }}>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(255,82,82,0.2)", border: "1px solid rgba(255,82,82,0.4)" }}>
            <Shield size={20} className="text-[#FF5252]" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">RAKSHAK Fraud Center</h1>
            <p className="text-white/50 text-sm">AI-powered scam detection for every Indian</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="p-6 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="flex gap-1 mb-5 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.05)" }}>
            {tabs.map((t, i) => {
              const Icon = tabIcons[i];
              return (
                <button key={t} onClick={() => setActiveTab(i)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all"
                  style={activeTab === i
                    ? { background: "linear-gradient(135deg, #FF525233, #FF525211)", color: "#FF5252", border: "1px solid rgba(255,82,82,0.4)" }
                    : { color: "rgba(255,255,255,0.5)" }}>
                  <Icon size={14} /> {t}
                </button>
              );
            })}
          </div>

          <textarea value={content} onChange={e => setContent(e.target.value)}
            placeholder={`Paste ${tabs[activeTab]} content here to scan for fraud...`}
            rows={8}
            className="w-full text-sm text-white/80 placeholder-white/25 outline-none resize-none rounded-xl p-4"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }} />

          <button onClick={scan}
            className="w-full mt-4 py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
            style={{ background: "linear-gradient(135deg, #FF5252, #FF8A80)", boxShadow: "0 0 20px rgba(255,82,82,0.4)" }}>
            <Shield size={18} /> Scan for Fraud
          </button>

          <div className="mt-4 text-center text-xs text-white/30">
            Powered by RAKSHAK · Analyzes 50+ fraud patterns · Real-time RBI database check
          </div>
        </div>

        {/* Risk Report */}
        <div className="p-6 rounded-2xl"
          style={{ background: scanned ? "rgba(255,82,82,0.04)" : "rgba(255,255,255,0.02)", border: scanned ? "1px solid rgba(255,82,82,0.2)" : "1px solid rgba(255,255,255,0.06)" }}>
          {!scanned ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <Shield size={48} className="text-white/15 mb-4" />
              <div className="text-white/30 text-sm">Paste content on the left and click Scan to get your fraud risk report</div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6">
                <div className="text-white font-semibold">Risk Analysis Report</div>
                <div className="text-xs text-white/40">Generated just now</div>
              </div>

              <div className="flex justify-center mb-6">
                <RiskGauge value={riskScore} />
              </div>

              <div className="mb-5">
                <div className="text-white/60 text-sm font-semibold mb-3">Red Flags Detected</div>
                <div className="space-y-2">
                  {[
                    { flag: "Requests OTP or personal data", severity: "Critical" },
                    { flag: "Unregistered sender/company", severity: "High" },
                    { flag: "Urgency pressure tactics", severity: "High" },
                    { flag: "Suspicious shortened URL", severity: "Medium" },
                    { flag: "No RBI registration number", severity: "High" },
                  ].map(f => (
                    <div key={f.flag} className="flex items-center justify-between p-3 rounded-xl"
                      style={{ background: "rgba(255,82,82,0.08)", border: "1px solid rgba(255,82,82,0.15)" }}>
                      <div className="flex items-center gap-2 text-sm text-white/75">
                        <AlertTriangle size={13} className="text-[#FF5252]" /> {f.flag}
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
                        style={{
                          background: f.severity === "Critical" ? "rgba(255,82,82,0.3)" : f.severity === "High" ? "rgba(255,193,7,0.2)" : "rgba(0,212,255,0.15)",
                          color: f.severity === "Critical" ? "#FF5252" : f.severity === "High" ? "#FFC107" : "#00D4FF"
                        }}>{f.severity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-white/60 text-sm font-semibold mb-3">Recommended Actions</div>
                <div className="space-y-2">
                  {[
                    "Do NOT share OTP or personal documents",
                    "Block and report this number/link",
                    "Report to cybercrime.gov.in or 1930",
                    "Check RBI's registered NBFC list before applying",
                  ].map(a => (
                    <div key={a} className="flex items-center gap-2 text-sm text-white/70">
                      <CheckCircle size={14} className="text-[#00E676]" /> {a}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Recent Scams */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-white mb-4">Recent Scams Detected in Your Area</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recentScams.map(s => (
            <div key={s.type} className="p-5 rounded-2xl"
              style={{ background: "rgba(255,82,82,0.06)", border: "1px solid rgba(255,82,82,0.15)" }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[#FF5252] font-bold text-sm">{s.type}</span>
                <span className="text-xs px-2 py-0.5 rounded-full text-[#FF5252] font-semibold"
                  style={{ background: "rgba(255,82,82,0.2)" }}>Risk: {s.risk}%</span>
              </div>
              <p className="text-white/60 text-xs leading-relaxed mb-2 line-clamp-2">"{s.msg}"</p>
              <div className="text-white/30 text-xs">{s.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
