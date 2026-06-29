import { Link } from "wouter";
import { Mic, Shield, PiggyBank, Leaf, Compass, BookOpen, TrendingUp, ArrowRight } from "lucide-react";

const agents = [
  {
    name: "VAANI", tagline: "Voice & Translation Agent", icon: Mic, color: "#00D4FF",
    desc: "Speaks your language. Understands and responds in Hindi, Tamil, Marathi and 9 more languages.",
    tags: ["Speech", "Translation", "Communication"], lastActivity: "2 mins ago"
  },
  {
    name: "RAKSHAK", tagline: "Fraud Protection Agent", icon: Shield, color: "#FF5252",
    desc: "Your digital bodyguard. Scans UPI links, SMS, and WhatsApp for fraud patterns in real time.",
    tags: ["Fraud Detection", "Scam Prevention", "UPI Risk", "Link Scanning"], lastActivity: "Just now"
  },
  {
    name: "NIDHI", tagline: "Savings & Budgeting Agent", icon: PiggyBank, color: "#00E676",
    desc: "Your personal finance manager. Creates savings plans, tracks budgets, and builds emergency funds.",
    tags: ["Budgeting", "Savings Plans", "Emergency Fund"], lastActivity: "5 mins ago"
  },
  {
    name: "KRISHI", tagline: "Farmer Support Agent", icon: Leaf, color: "#FFC107",
    desc: "Built for India's farmers. Crop planning, agricultural finance, subsidy discovery, and weather insights.",
    tags: ["Agriculture Finance", "Crop Planning", "Farmer Subsidies"], lastActivity: "12 mins ago"
  },
  {
    name: "DISHA", tagline: "Government Schemes Agent", icon: Compass, color: "#7C4DFF",
    desc: "Matches you to 500+ government schemes. Automated eligibility checking with deadline reminders.",
    tags: ["Eligibility Matching", "Subsidy Discovery", "Scheme Reminders"], lastActivity: "30 mins ago"
  },
  {
    name: "SAATHI", tagline: "Financial Literacy Coach", icon: BookOpen, color: "#00BCD4",
    desc: "2-minute micro-lessons on insurance, UPI safety, investments, and financial behaviour coaching.",
    tags: ["Micro-learning", "Financial Education", "Behaviour Coaching"], lastActivity: "1 hour ago"
  },
  {
    name: "SETU", tagline: "Investment Advisor & Escalation", icon: TrendingUp, color: "#E040FB",
    desc: "Risk-profiled investment guidance for FDs, Mutual Funds, and Index Funds. Connects you to experts.",
    tags: ["Investment Guidance", "Risk Profiling", "Expert Connection"], lastActivity: "2 hours ago"
  },
];

const agentLinks: Record<string, string> = {
  VAANI: "/voice", RAKSHAK: "/fraud", NIDHI: "/savings",
  KRISHI: "/farmer", DISHA: "/schemes", SAATHI: "/academy", SETU: "/investment"
};

export default function AgentHub() {
  return (
    <div className="p-6 max-w-7xl" style={{ color: "white", fontFamily: "Poppins, sans-serif" }}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">AI Agent Hub</h1>
        <p className="text-white/50 text-sm mt-1">7 specialized agents working together for your financial wellbeing</p>
      </div>

      {/* Status Bar */}
      <div className="mb-8 p-4 rounded-2xl flex items-center gap-4"
        style={{ background: "rgba(0,230,118,0.06)", border: "1px solid rgba(0,230,118,0.2)" }}>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#00E676] animate-pulse" />
          <span className="text-[#00E676] font-semibold text-sm">All Systems Operational</span>
        </div>
        <div className="text-white/40 text-xs">7 / 7 agents active · LangGraph Orchestrator: Online · Response time: 1.2s avg</div>
      </div>

      {/* Agent Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {agents.map(agent => (
          <div key={agent.name} className="p-6 rounded-2xl flex flex-col gap-4 transition-all hover:scale-[1.02]"
            style={{ background: `${agent.color}06`, border: `1px solid ${agent.color}22`, backdropFilter: "blur(10px)" }}>
            {/* Header */}
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${agent.color}18`, border: `1px solid ${agent.color}44`, boxShadow: `0 0 20px ${agent.color}22` }}>
                <agent.icon size={26} style={{ color: agent.color }} />
              </div>
              <div className="flex-1">
                <div className="text-xl font-black" style={{ color: agent.color }}>{agent.name}</div>
                <div className="text-white/60 text-xs mt-0.5">{agent.tagline}</div>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse" />
                <span className="text-[#00E676] text-xs font-semibold">Active</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-white/65 text-sm leading-relaxed">{agent.desc}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {agent.tags.map(tag => (
                <span key={tag} className="px-2.5 py-1 rounded-full text-[10px] font-semibold"
                  style={{ background: `${agent.color}15`, border: `1px solid ${agent.color}33`, color: agent.color }}>
                  {tag}
                </span>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-white/8">
              <div className="text-white/35 text-xs">Last active: {agent.lastActivity}</div>
              <Link href={agentLinks[agent.name] || "/dashboard"}>
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all hover:opacity-80"
                  style={{ background: `${agent.color}20`, border: `1px solid ${agent.color}40`, color: agent.color }}>
                  Talk to Agent <ArrowRight size={12} />
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Architecture CTA */}
      <div className="mt-8 p-6 rounded-2xl flex items-center justify-between"
        style={{ background: "linear-gradient(135deg, rgba(124,77,255,0.1), rgba(0,212,255,0.1))", border: "1px solid rgba(0,212,255,0.2)" }}>
        <div>
          <div className="text-white font-semibold">Multi-Agent Architecture</div>
          <div className="text-white/50 text-sm mt-0.5">See how all 7 agents collaborate using LangGraph orchestration</div>
        </div>
        <Link href="/architecture">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
            style={{ background: "linear-gradient(135deg, #7C4DFF, #00D4FF)" }}>
            View Architecture <ArrowRight size={14} />
          </button>
        </Link>
      </div>
    </div>
  );
}
