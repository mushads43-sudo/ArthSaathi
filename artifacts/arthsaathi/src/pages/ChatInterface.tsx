import { useState } from "react";
import { Mic, Send, Shield, PiggyBank, Compass, AlertTriangle, CheckCircle, ArrowRight } from "lucide-react";

const conversations = [
  { id: 1, preview: "WhatsApp loan offer ₹50,000 — scam?", time: "Just now", active: true },
  { id: 2, preview: "How to apply for PM Kisan?", time: "2 hrs ago", active: false },
  { id: 3, preview: "Emergency fund planning help", time: "Yesterday", active: false },
  { id: 4, preview: "UPI safety tips please", time: "2 days ago", active: false },
];

const agentResponses = [
  {
    agent: "RAKSHAK", color: "#FF5252", icon: Shield, delay: 0,
    content: (
      <div>
        <div className="flex items-center gap-3 mb-3">
          <div>
            <div className="text-2xl font-black text-[#FF5252]">92%</div>
            <div className="text-xs text-white/50">Scam Risk Score</div>
          </div>
          <div className="flex-1 h-2 rounded-full bg-white/10">
            <div className="h-2 rounded-full" style={{ width: "92%", background: "linear-gradient(90deg, #FFC107, #FF5252)" }} />
          </div>
        </div>
        <div className="space-y-1.5">
          {["Unregistered NBFC", "Requests advance fee", "No physical address", "Urgency pressure tactics"].map(f => (
            <div key={f} className="flex items-center gap-2 text-xs text-white/70">
              <AlertTriangle size={10} className="text-[#FF5252]" /> {f}
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    agent: "NIDHI", color: "#00E676", icon: PiggyBank, delay: 1,
    content: (
      <div>
        <div className="text-sm text-white/70 mb-2">Loan Affordability Analysis</div>
        <div className="space-y-2">
          {[
            { label: "Your Income", value: "₹32,000/mo" },
            { label: "Safe EMI (30%)", value: "₹9,600/mo" },
            { label: "Loan EMI @ 3%/mo", value: "₹16,500/mo" },
          ].map(r => (
            <div key={r.label} className="flex justify-between text-xs">
              <span className="text-white/50">{r.label}</span>
              <span className="text-white font-semibold">{r.value}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 p-2 rounded-lg text-xs text-[#FF5252]"
          style={{ background: "rgba(255,82,82,0.1)" }}>
          This loan would exceed safe debt limit by 72%
        </div>
      </div>
    )
  },
  {
    agent: "DISHA", color: "#7C4DFF", icon: Compass, delay: 2,
    content: (
      <div>
        <div className="text-sm text-white/70 mb-3">Government Alternatives</div>
        <div className="space-y-2">
          {[
            { name: "PM SVANidhi", amount: "₹50,000", rate: "0% interest", badge: "Eligible" },
            { name: "PMJDY OD Facility", amount: "₹10,000", rate: "No collateral", badge: "Check" },
          ].map(s => (
            <div key={s.name} className="flex items-center justify-between p-2 rounded-lg"
              style={{ background: "rgba(124,77,255,0.1)" }}>
              <div>
                <div className="text-white text-xs font-semibold">{s.name}</div>
                <div className="text-white/50 text-[10px]">{s.amount} · {s.rate}</div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
                style={{ background: "rgba(0,230,118,0.2)", color: "#00E676" }}>{s.badge}</span>
            </div>
          ))}
        </div>
      </div>
    )
  },
];

export default function ChatInterface() {
  const [input, setInput] = useState("");
  const [activeConv, setActiveConv] = useState(1);

  return (
    <div className="flex h-screen" style={{ color: "white", fontFamily: "Poppins, sans-serif" }}>
      {/* Conversation List */}
      <div className="w-72 flex flex-col border-r border-white/8"
        style={{ background: "rgba(255,255,255,0.02)" }}>
        <div className="p-4 border-b border-white/8">
          <h2 className="text-white font-semibold">Conversations</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {conversations.map(c => (
            <button key={c.id} onClick={() => setActiveConv(c.id)}
              className="w-full text-left p-3 rounded-xl transition-all"
              style={activeConv === c.id
                ? { background: "rgba(124,77,255,0.15)", border: "1px solid rgba(124,77,255,0.3)" }
                : { background: "transparent", border: "1px solid transparent" }}>
              <div className="text-white/80 text-sm font-medium truncate">{c.preview}</div>
              <div className="text-white/35 text-xs mt-0.5">{c.time}</div>
            </button>
          ))}
        </div>
        <div className="p-3">
          <button className="w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
            style={{ background: "linear-gradient(135deg, #7C4DFF, #00D4FF)" }}>
            + New Chat
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-white/8 flex items-center justify-between">
          <div>
            <div className="text-white font-semibold">Multi-Agent Analysis</div>
            <div className="text-white/40 text-xs">RAKSHAK · NIDHI · DISHA · VAANI</div>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#00E676]">
            <div className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse" />
            4 Agents Online
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* User message */}
          <div className="flex justify-end">
            <div className="max-w-lg p-4 rounded-2xl rounded-tr-sm"
              style={{ background: "linear-gradient(135deg, rgba(124,77,255,0.3), rgba(0,212,255,0.2))", border: "1px solid rgba(0,212,255,0.3)" }}>
              <p className="text-white text-sm leading-relaxed">
                I received a WhatsApp message offering instant ₹50,000 loan. No documents needed, just OTP. Should I apply?
              </p>
            </div>
          </div>

          {/* Multi-agent response panel */}
          <div className="space-y-4">
            <div className="text-white/40 text-xs text-center">ArthSaathi analyzing with 4 agents...</div>
            {agentResponses.map(resp => (
              <div key={resp.agent} className="p-5 rounded-2xl"
                style={{ background: `${resp.color}08`, border: `1px solid ${resp.color}25` }}>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: `${resp.color}22` }}>
                    <resp.icon size={14} style={{ color: resp.color }} />
                  </div>
                  <span className="font-bold text-sm" style={{ color: resp.color }}>{resp.agent}</span>
                </div>
                {resp.content}
              </div>
            ))}

            {/* Final recommendation */}
            <div className="p-5 rounded-2xl"
              style={{ background: "rgba(255,82,82,0.06)", border: "2px solid rgba(255,82,82,0.4)" }}>
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={18} className="text-[#FF5252]" />
                <span className="text-[#FF5252] font-bold">FRAUD ALERT — Do NOT Proceed</span>
              </div>
              <div className="space-y-2 mb-4">
                {[
                  "Never share OTP with anyone",
                  "Real lenders don't ask for upfront fees",
                  "Check RBI's registered NBFC list",
                  "Apply for PM SVANidhi — official government scheme",
                ].map(a => (
                  <div key={a} className="flex items-center gap-2 text-sm text-white/70">
                    <CheckCircle size={14} className="text-[#00E676]" /> {a}
                  </div>
                ))}
              </div>
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ background: "linear-gradient(135deg, #7C4DFF, #00D4FF)" }}>
                Apply for PM SVANidhi <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="p-4 border-t border-white/8">
          <div className="flex items-center gap-3 p-3 rounded-2xl"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <button className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(0,212,255,0.15)" }}>
              <Mic size={16} className="text-[#00D4FF]" />
            </button>
            <input value={input} onChange={e => setInput(e.target.value)}
              placeholder="Ask ArthSaathi in your language..."
              className="flex-1 bg-transparent text-sm text-white/80 placeholder-white/30 outline-none" />
            <button className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #7C4DFF, #00D4FF)" }}>
              <Send size={14} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
