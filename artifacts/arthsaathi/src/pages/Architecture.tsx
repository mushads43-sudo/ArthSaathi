import { useEffect, useState } from "react";
import { Shield, PiggyBank, Leaf, Compass, BookOpen, TrendingUp, Mic, CheckCircle } from "lucide-react";

const agents = [
  { name: "VAANI", icon: Mic, color: "#00D4FF", uptime: "99.9%" },
  { name: "RAKSHAK", icon: Shield, color: "#FF5252", uptime: "99.8%" },
  { name: "NIDHI", icon: PiggyBank, color: "#00E676", uptime: "100%" },
  { name: "KRISHI", icon: Leaf, color: "#FFC107", uptime: "99.7%" },
  { name: "DISHA", icon: Compass, color: "#7C4DFF", uptime: "99.9%" },
  { name: "SAATHI", icon: BookOpen, color: "#00BCD4", uptime: "100%" },
  { name: "SETU", icon: TrendingUp, color: "#E040FB", uptime: "99.6%" },
];

const flowNodes = [
  { id: "user", label: "User Query", sub: "Voice / Text / WhatsApp", color: "#00D4FF", x: 50, y: 5 },
  { id: "context", label: "Context Engine", sub: "Language + Profile Analysis", color: "#7C4DFF", x: 50, y: 20 },
  { id: "langgraph", label: "LangGraph Orchestrator", sub: "Multi-agent coordination", color: "#E040FB", x: 50, y: 35 },
  { id: "agents", label: "Agent Selection", sub: "Relevance scoring", color: "#FFC107", x: 50, y: 50 },
  { id: "knowledge", label: "Knowledge Layer", sub: "RBI · UIDAI · NPCI · SEBI", color: "#00BCD4", x: 50, y: 70 },
  { id: "rec", label: "Recommendation Engine", sub: "Consensus + personalization", color: "#00E676", x: 50, y: 83 },
  { id: "response", label: "Final Response", sub: "Multilingual · Voice · Text", color: "#00D4FF", x: 50, y: 95 },
];

function FlowNode({ node, active }: { node: typeof flowNodes[0], active: boolean }) {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="px-6 py-3 rounded-2xl text-center transition-all duration-500"
        style={{
          background: active ? `${node.color}18` : "rgba(255,255,255,0.04)",
          border: `1.5px solid ${active ? node.color : "rgba(255,255,255,0.08)"}`,
          boxShadow: active ? `0 0 20px ${node.color}30` : "none",
          minWidth: "240px"
        }}>
        <div className="font-semibold text-sm" style={{ color: active ? node.color : "rgba(255,255,255,0.7)" }}>{node.label}</div>
        <div className="text-xs text-white/40 mt-0.5">{node.sub}</div>
      </div>
    </div>
  );
}

export default function Architecture() {
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActiveNode(n => (n + 1) % flowNodes.length), 800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="p-6 max-w-7xl" style={{ color: "white", fontFamily: "Poppins, sans-serif" }}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Multi-Agent Architecture</h1>
        <p className="text-white/50 text-sm mt-1">LangGraph-powered orchestration for comprehensive financial intelligence</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Flow Diagram */}
        <div className="lg:col-span-2 p-8 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h2 className="text-white font-semibold mb-6">Query Processing Flow</h2>
          <div className="flex flex-col items-center gap-3">
            {flowNodes.map((node, i) => (
              <div key={node.id} className="flex flex-col items-center w-full">
                <FlowNode node={node} active={activeNode === i} />
                {i < flowNodes.length - 1 && (
                  <div className="w-0.5 h-6 my-1 rounded-full transition-all duration-300"
                    style={{ background: activeNode >= i ? "linear-gradient(180deg, rgba(0,212,255,0.6), rgba(124,77,255,0.3))" : "rgba(255,255,255,0.08)" }} />
                )}
                {/* Show agents grid after "agents" node */}
                {node.id === "agents" && (
                  <div className="grid grid-cols-4 gap-2 mt-3 mb-3 w-full max-w-lg">
                    {agents.map(a => (
                      <div key={a.name} className="px-2 py-2 rounded-xl flex flex-col items-center gap-1 transition-all"
                        style={{
                          background: `${a.color}10`,
                          border: `1px solid ${a.color}30`,
                          opacity: activeNode === 3 ? 1 : 0.5,
                        }}>
                        <a.icon size={14} style={{ color: a.color }} />
                        <span className="text-[9px] font-bold" style={{ color: a.color }}>{a.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* System Status + Tech Stack */}
        <div className="space-y-5">
          {/* Live Status */}
          <div className="p-5 rounded-2xl"
            style={{ background: "rgba(0,230,118,0.06)", border: "1px solid rgba(0,230,118,0.2)" }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-[#00E676] animate-pulse" />
              <h2 className="text-[#00E676] font-semibold text-sm">Live System Status</h2>
            </div>
            <div className="space-y-2.5">
              {agents.map(a => (
                <div key={a.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <a.icon size={13} style={{ color: a.color }} />
                    <span className="text-white/70 text-xs">{a.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#00E676] text-xs font-semibold">{a.uptime}</span>
                    <CheckCircle size={11} className="text-[#00E676]" />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-white/10">
              {[
                { label: "Avg Response Time", value: "1.2s" },
                { label: "Daily Queries", value: "12,400" },
                { label: "Accuracy Rate", value: "97.3%" },
              ].map(m => (
                <div key={m.label} className="flex justify-between text-xs mt-2">
                  <span className="text-white/40">{m.label}</span>
                  <span className="text-white font-semibold">{m.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="p-5 rounded-2xl"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <h2 className="text-white font-semibold text-sm mb-4">Technology Stack</h2>
            <div className="space-y-2">
              {[
                { layer: "Orchestration", tech: "LangGraph + LangChain", color: "#E040FB" },
                { layer: "LLM", tech: "GPT-4o + Gemini 1.5", color: "#7C4DFF" },
                { layer: "Voice", tech: "Whisper + IndicNLP", color: "#00D4FF" },
                { layer: "Database", tech: "PostgreSQL + Redis", color: "#00E676" },
                { layer: "APIs", tech: "RBI · UIDAI · NPCI", color: "#FFC107" },
                { layer: "Frontend", tech: "React + TypeScript", color: "#00BCD4" },
              ].map(t => (
                <div key={t.layer} className="flex items-center justify-between py-1.5 border-b border-white/5">
                  <span className="text-white/50 text-xs">{t.layer}</span>
                  <span className="text-xs font-medium" style={{ color: t.color }}>{t.tech}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Knowledge Sources */}
          <div className="p-5 rounded-2xl"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <h2 className="text-white font-semibold text-sm mb-3">Knowledge Sources</h2>
            <div className="flex flex-wrap gap-1.5">
              {["RBI", "UIDAI", "NPCI", "SEBI", "NABARD", "Ministry of Finance", "myScheme.gov.in", "Agri Market APIs", "PMJDY", "MSME Portal"].map(s => (
                <span key={s} className="px-2.5 py-1 rounded-full text-[10px] font-semibold text-white/70"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
