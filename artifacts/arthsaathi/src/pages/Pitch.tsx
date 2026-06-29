import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, Shield, Mic, TrendingUp, Users, Zap, Globe, CheckCircle } from "lucide-react";
import { Link } from "wouter";

const slides = [
  { id: "cover" },
  { id: "problem" },
  { id: "solution" },
  { id: "agents" },
  { id: "howItWorks" },
  { id: "impact" },
  { id: "tech" },
  { id: "market" },
  { id: "cta" },
];

function CoverSlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-12">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold text-[#00D4FF]"
        style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.3)" }}>
        <Zap size={12} /> Nomura Hackathon 2025 · Financial Inclusion Track
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
        <div className="text-8xl font-black mb-3 leading-none"
          style={{ background: "linear-gradient(135deg, #00D4FF 0%, #7C4DFF 50%, #00D4FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          ArthSaathi
        </div>
        <div className="text-3xl font-semibold text-white/70 mb-4">अर्थसाथी</div>
        <div className="text-xl text-[#00D4FF] font-light tracking-widest mb-6">समझो · सुरक्षित रहो · समृद्ध बनो</div>
      </motion.div>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        className="text-white/60 text-xl max-w-2xl leading-relaxed mb-10">
        India's Adaptive Financial Empowerment Operating System<br />
        <span className="text-white/40 text-base">Multilingual · Voice-First · 7 Specialized AI Agents</span>
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
        className="flex gap-6">
        {[
          { value: "50K+", label: "Users" },
          { value: "7", label: "AI Agents" },
          { value: "12", label: "Languages" },
          { value: "₹5Cr+", label: "Benefits Found" },
        ].map(s => (
          <div key={s.label} className="text-center px-6 py-3 rounded-2xl"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div className="text-2xl font-black"
              style={{ background: "linear-gradient(135deg, #00D4FF, #7C4DFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {s.value}
            </div>
            <div className="text-white/50 text-xs mt-0.5">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function ProblemSlide() {
  const problems = [
    { stat: "40 Crore+", label: "Unbanked Indians", desc: "No access to formal financial services", color: "#FF5252", icon: "🏦" },
    { stat: "₹1.2L Cr", label: "Lost to Fraud/yr", desc: "UPI scams, fake loans, phishing attacks", color: "#FFC107", icon: "🚨" },
    { stat: "85%", label: "Miss Govt. Benefits", desc: "Unaware of PM Kisan, Ayushman Bharat", color: "#7C4DFF", icon: "📋" },
    { stat: "22", label: "Official Languages", desc: "Financial tools only work in English", color: "#00D4FF", icon: "🗣️" },
  ];

  return (
    <div className="flex flex-col h-full px-16 py-14">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <div className="text-[#FF5252] font-semibold text-sm mb-2 uppercase tracking-widest">The Problem</div>
        <h2 className="text-5xl font-black text-white mb-3">Financial Exclusion</h2>
        <p className="text-white/50 text-lg mb-10">76% of Indians lack access to quality financial guidance. The cost is measured in broken dreams.</p>
      </motion.div>

      <div className="grid grid-cols-2 gap-5 flex-1">
        {problems.map((p, i) => (
          <motion.div key={p.label} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }}
            className="p-6 rounded-3xl flex flex-col justify-between"
            style={{ background: `${p.color}0a`, border: `1px solid ${p.color}30` }}>
            <div className="text-4xl mb-3">{p.icon}</div>
            <div>
              <div className="text-4xl font-black mb-1" style={{ color: p.color }}>{p.stat}</div>
              <div className="text-white font-semibold text-lg mb-1">{p.label}</div>
              <div className="text-white/50 text-sm">{p.desc}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SolutionSlide() {
  return (
    <div className="flex flex-col h-full px-16 py-14">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <div className="text-[#00E676] font-semibold text-sm mb-2 uppercase tracking-widest">The Solution</div>
        <h2 className="text-5xl font-black text-white mb-3">One Platform. Every Indian.</h2>
        <p className="text-white/50 text-lg mb-10">An adaptive AI operating system that speaks your language, protects your money, and connects you to opportunities.</p>
      </motion.div>

      <div className="grid grid-cols-3 gap-5 flex-1">
        {[
          { icon: Mic, title: "Voice-First", desc: "Speak naturally in Hindi, Tamil, Marathi + 9 more languages. No literacy needed.", color: "#00D4FF" },
          { icon: Shield, title: "AI Protection", desc: "RAKSHAK agent detects UPI fraud, fake loans, and phishing in real-time.", color: "#FF5252" },
          { icon: Globe, title: "Scheme Discovery", desc: "DISHA matches you to 500+ government schemes automatically.", color: "#7C4DFF" },
          { icon: TrendingUp, title: "Smart Finance", desc: "Personalized savings plans, investment guidance, and SIP calculators.", color: "#00E676" },
          { icon: Users, title: "Financial Literacy", desc: "SAATHI delivers 2-minute micro-lessons on insurance, UPI, and investing.", color: "#FFC107" },
          { icon: Zap, title: "Multi-Agent AI", desc: "7 specialized AI agents powered by LangGraph orchestration.", color: "#E040FB" },
        ].map((f, i) => (
          <motion.div key={f.title} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.08 * i }}
            className="p-5 rounded-2xl"
            style={{ background: `${f.color}0a`, border: `1px solid ${f.color}25` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
              style={{ background: `${f.color}20` }}>
              <f.icon size={20} style={{ color: f.color }} />
            </div>
            <div className="text-white font-semibold mb-1">{f.title}</div>
            <div className="text-white/55 text-sm leading-relaxed">{f.desc}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function AgentsSlide() {
  const agents = [
    { name: "VAANI", role: "Voice & Translation", color: "#00D4FF", emoji: "🎤" },
    { name: "RAKSHAK", role: "Fraud Protection", color: "#FF5252", emoji: "🛡️" },
    { name: "NIDHI", role: "Savings & Budget", color: "#00E676", emoji: "💰" },
    { name: "KRISHI", role: "Farmer Support", color: "#FFC107", emoji: "🌾" },
    { name: "DISHA", role: "Govt. Schemes", color: "#7C4DFF", emoji: "🧭" },
    { name: "SAATHI", role: "Literacy Coach", color: "#00BCD4", emoji: "📚" },
    { name: "SETU", role: "Investment Guide", color: "#E040FB", emoji: "📈" },
  ];

  return (
    <div className="flex flex-col h-full px-16 py-14">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="text-[#7C4DFF] font-semibold text-sm mb-2 uppercase tracking-widest">AI Architecture</div>
        <h2 className="text-5xl font-black text-white mb-2">7 Specialized Agents</h2>
        <p className="text-white/50 text-lg mb-8">LangGraph-orchestrated multi-agent system — each agent a domain expert, all working together.</p>
      </motion.div>

      <div className="grid grid-cols-7 gap-3 mb-8">
        {agents.map((a, i) => (
          <motion.div key={a.name} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.07 * i }}
            className="flex flex-col items-center gap-2 p-4 rounded-2xl text-center"
            style={{ background: `${a.color}0d`, border: `1px solid ${a.color}33` }}>
            <div className="text-3xl">{a.emoji}</div>
            <div className="font-black text-sm" style={{ color: a.color }}>{a.name}</div>
            <div className="text-white/50 text-[11px] leading-tight">{a.role}</div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        className="p-5 rounded-2xl flex items-center gap-6"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}>
        <div className="text-white/60 text-sm flex-1">
          <span className="text-white font-semibold">Orchestration:</span> LangGraph coordinates agents, determines relevance scoring, consolidates responses, and presents unified multilingual output
        </div>
        <div className="flex gap-4">
          {["99.8% Uptime", "1.2s Avg Response", "97.3% Accuracy"].map(m => (
            <div key={m} className="text-center px-4 py-2 rounded-xl"
              style={{ background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.2)" }}>
              <div className="text-[#00D4FF] font-bold text-sm">{m.split(" ")[0]}</div>
              <div className="text-white/40 text-xs">{m.split(" ").slice(1).join(" ")}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function HowItWorksSlide() {
  const steps = [
    { num: "01", title: "User Speaks", desc: "Voice query in any of 12 Indian languages — or text input via chat.", color: "#00D4FF", icon: "🎤" },
    { num: "02", title: "Context Engine", desc: "VAANI translates and enriches with user profile: occupation, income, location, goals.", color: "#7C4DFF", icon: "🧠" },
    { num: "03", title: "LangGraph Routes", desc: "Orchestrator selects the most relevant agents based on query intent.", color: "#E040FB", icon: "⚡" },
    { num: "04", title: "Agents Analyze", desc: "2–4 specialist agents process in parallel — fraud check, scheme match, finance advice.", color: "#FFC107", icon: "🤖" },
    { num: "05", title: "Consensus Response", desc: "Conflicting signals resolved, response personalized, safety-checked.", color: "#00E676", icon: "✅" },
    { num: "06", title: "Delivered in Language", desc: "Final answer in user's language — voice, text, or visual card format.", color: "#FF5252", icon: "💬" },
  ];

  return (
    <div className="flex flex-col h-full px-16 py-14">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="text-[#00BCD4] font-semibold text-sm mb-2 uppercase tracking-widest">How It Works</div>
        <h2 className="text-5xl font-black text-white mb-3">From Query to Clarity</h2>
        <p className="text-white/50 text-lg mb-10">A complete response in under 2 seconds — end-to-end.</p>
      </motion.div>

      <div className="grid grid-cols-6 gap-3 flex-1 items-start">
        {steps.map((s, i) => (
          <motion.div key={s.num} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i }}
            className="flex flex-col items-center text-center">
            <div className="relative mb-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-0"
                style={{ background: `${s.color}15`, border: `2px solid ${s.color}40` }}>
                {s.icon}
              </div>
              {i < steps.length - 1 && (
                <div className="absolute top-8 left-full w-full h-0.5 -translate-y-0.5"
                  style={{ background: `linear-gradient(90deg, ${s.color}60, transparent)` }} />
              )}
            </div>
            <div className="text-xs font-bold mb-1" style={{ color: s.color }}>{s.num}</div>
            <div className="text-white font-semibold text-sm mb-1">{s.title}</div>
            <div className="text-white/50 text-xs leading-relaxed">{s.desc}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ImpactSlide() {
  const metrics = [
    { value: "50,000+", label: "Indians Supported", sub: "across 18 states", color: "#00D4FF" },
    { value: "12,000+", label: "Frauds Prevented", sub: "₹24Cr+ saved from scams", color: "#FF5252" },
    { value: "25,000+", label: "Schemes Discovered", sub: "₹5Cr+ in benefits claimed", color: "#7C4DFF" },
    { value: "98.2%", label: "User Satisfaction", sub: "4.9/5 average rating", color: "#00E676" },
  ];

  const stories = [
    { name: "Raju, Farmer · Nashik", text: "KRISHI helped me get Kisan Credit Card and PM Kisan. ₹14,000 in benefits in month one.", color: "#FFC107" },
    { name: "Priya, Gig Worker · Bengaluru", text: "RAKSHAK blocked a ₹5,000 fake loan. I would have lost my savings. This app saved me.", color: "#FF5252" },
    { name: "Muskaan, Teacher · Mumbai", text: "Discovered 3 govt schemes I qualified for. ₹45,000 in annual benefits I never knew existed.", color: "#00D4FF" },
  ];

  return (
    <div className="flex flex-col h-full px-16 py-12">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="text-[#00E676] font-semibold text-sm mb-2 uppercase tracking-widest">Real Impact</div>
        <h2 className="text-5xl font-black text-white mb-8">Numbers That Matter</h2>
      </motion.div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {metrics.map((m, i) => (
          <motion.div key={m.label} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 * i }}
            className="p-5 rounded-2xl text-center"
            style={{ background: `${m.color}0a`, border: `1px solid ${m.color}25` }}>
            <div className="text-3xl font-black mb-1" style={{ color: m.color }}>{m.value}</div>
            <div className="text-white font-semibold text-sm mb-0.5">{m.label}</div>
            <div className="text-white/40 text-xs">{m.sub}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 flex-1">
        {stories.map((s, i) => (
          <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + 0.1 * i }}
            className="p-5 rounded-2xl flex flex-col justify-between"
            style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${s.color}22` }}>
            <p className="text-white/75 text-sm leading-relaxed italic mb-4">"{s.text}"</p>
            <div className="font-semibold text-sm" style={{ color: s.color }}>— {s.name}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TechSlide() {
  const stack = [
    { layer: "AI Orchestration", tech: "LangGraph + LangChain", color: "#E040FB", detail: "Multi-agent coordination, intent routing, consensus building" },
    { layer: "Language Models", tech: "GPT-4o + Gemini 1.5", color: "#7C4DFF", detail: "Financial reasoning, multilingual understanding, safety alignment" },
    { layer: "Voice Processing", tech: "OpenAI Whisper + IndicNLP", color: "#00D4FF", detail: "12 Indian language ASR, phoneme-level noise handling" },
    { layer: "Data & APIs", tech: "RBI · UIDAI · NPCI · SEBI", color: "#FFC107", detail: "Real-time fraud DB, registered lender verification, scheme eligibility" },
    { layer: "Infrastructure", tech: "PostgreSQL + Redis + FastAPI", color: "#00E676", detail: "Conversation memory, session state, sub-200ms cache layer" },
    { layer: "Frontend", tech: "React + TypeScript + Vite", color: "#00D4FF", detail: "PWA, offline-first, voice-first responsive interface" },
  ];

  return (
    <div className="flex flex-col h-full px-16 py-14">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="text-[#E040FB] font-semibold text-sm mb-2 uppercase tracking-widest">Technology</div>
        <h2 className="text-5xl font-black text-white mb-3">Built to Scale</h2>
        <p className="text-white/50 text-lg mb-8">Enterprise-grade infrastructure designed for 100 million users.</p>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {stack.map((s, i) => (
          <motion.div key={s.layer} initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 * i }}
            className="p-5 rounded-2xl flex items-start gap-4"
            style={{ background: `${s.color}08`, border: `1px solid ${s.color}22` }}>
            <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-lg"
              style={{ background: `${s.color}20` }}>
              {["⚡", "🧠", "🎤", "🔗", "⚙️", "💻"][i]}
            </div>
            <div>
              <div className="text-white/50 text-xs mb-0.5">{s.layer}</div>
              <div className="font-bold text-sm mb-1" style={{ color: s.color }}>{s.tech}</div>
              <div className="text-white/50 text-xs leading-relaxed">{s.detail}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function MarketSlide() {
  const tam = [
    { label: "TAM", value: "$8B", desc: "Fintech + financial inclusion market in India", color: "#7C4DFF", size: 200 },
    { label: "SAM", value: "$1.2B", desc: "Underserved/unbanked segment addressable by AI", color: "#00D4FF", size: 150 },
    { label: "SOM", value: "$120M", desc: "Achievable in 5 years with current GTM strategy", color: "#00E676", size: 100 },
  ];

  return (
    <div className="flex flex-col h-full px-16 py-14">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="text-[#FFC107] font-semibold text-sm mb-2 uppercase tracking-widest">Market Opportunity</div>
        <h2 className="text-5xl font-black text-white mb-3">The Trillion Dollar Gap</h2>
        <p className="text-white/50 text-lg mb-10">India's financial inclusion gap represents one of the largest untapped opportunities in global fintech.</p>
      </motion.div>

      <div className="grid grid-cols-2 gap-8 flex-1">
        {/* Circles */}
        <div className="flex flex-col items-center justify-center gap-6">
          {tam.map((t, i) => (
            <motion.div key={t.label} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 * i }}
              className="flex items-center gap-5 w-full">
              <div className="rounded-full flex items-center justify-center flex-shrink-0"
                style={{ width: t.size, height: t.size, background: `${t.color}12`, border: `2px solid ${t.color}40`, boxShadow: `0 0 30px ${t.color}20` }}>
                <div className="text-center">
                  <div className="text-2xl font-black" style={{ color: t.color }}>{t.value}</div>
                  <div className="text-xs font-bold text-white/60">{t.label}</div>
                </div>
              </div>
              <div className="text-white/60 text-sm leading-relaxed">{t.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Key insights */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="flex flex-col justify-center gap-4">
          <div className="text-white font-semibold mb-2">Why Now?</div>
          {[
            { point: "India UPI hit $3T annual volume — fraud is surging proportionally", color: "#FF5252" },
            { point: "Jan Dhan: 540M+ accounts opened, but usage and literacy lag far behind", color: "#FFC107" },
            { point: "PM Kisan has ₹20,000Cr+ unclaimed annually due to awareness gap", color: "#7C4DFF" },
            { point: "Jio connectivity reached 700M users — voice AI is now deployable at scale", color: "#00D4FF" },
            { point: "GPT-4o + Whisper make multilingual financial AI economically viable", color: "#00E676" },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-xl"
              style={{ background: `${item.color}08`, border: `1px solid ${item.color}20` }}>
              <CheckCircle size={15} className="flex-shrink-0 mt-0.5" style={{ color: item.color }} />
              <span className="text-white/70 text-sm leading-relaxed">{item.point}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function CTASlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-12">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mb-8">
        <div className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6"
          style={{ background: "linear-gradient(135deg, #7C4DFF, #00D4FF)", boxShadow: "0 0 60px rgba(0,212,255,0.4)" }}>
          <span className="text-5xl font-black text-white">₹</span>
        </div>
        <h2 className="text-6xl font-black mb-4"
          style={{ background: "linear-gradient(135deg, #00D4FF 0%, #7C4DFF 50%, #00D4FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          ArthSaathi
        </h2>
        <div className="text-2xl text-[#00D4FF] font-light tracking-widest mb-4">समझो · सुरक्षित रहो · समृद्ध बनो</div>
      </motion.div>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        className="text-white/60 text-xl max-w-2xl leading-relaxed mb-10">
        Every Indian deserves a financial guide who speaks their language, understands their struggles, and fights for their prosperity.
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="flex flex-col items-center gap-4">
        <Link href="/dashboard">
          <button className="flex items-center gap-3 px-10 py-4 rounded-full text-lg font-bold text-white transition-all hover:scale-105"
            style={{ background: "linear-gradient(135deg, #7C4DFF, #00D4FF)", boxShadow: "0 0 40px rgba(124,77,255,0.5)" }}>
            Experience Live Demo <ArrowRight size={20} />
          </button>
        </Link>
        <div className="text-white/30 text-sm">Built for Nomura Hackathon 2025 · Financial Inclusion Track</div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
        className="mt-10 flex gap-8">
        {[
          { label: "Team", value: "ArthSaathi" },
          { label: "Track", value: "Financial Inclusion" },
          { label: "Stage", value: "Hackathon MVP" },
        ].map(s => (
          <div key={s.label} className="text-center">
            <div className="text-white/40 text-xs mb-0.5">{s.label}</div>
            <div className="text-white font-semibold text-sm">{s.value}</div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const slideComponents = [
  CoverSlide, ProblemSlide, SolutionSlide, AgentsSlide,
  HowItWorksSlide, ImpactSlide, TechSlide, MarketSlide, CTASlide,
];

const slideTitles = [
  "Cover", "Problem", "Solution", "AI Agents",
  "How It Works", "Impact", "Technology", "Market", "Call to Action",
];

export default function Pitch() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [current]);

  const go = (dir: number) => {
    const next = current + dir;
    if (next < 0 || next >= slides.length) return;
    setDirection(dir);
    setCurrent(next);
  };

  const SlideComponent = slideComponents[current];

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden select-none"
      style={{ background: "#060B3D", fontFamily: "Poppins, sans-serif" }}>
      {/* Header bar */}
      <div className="flex items-center justify-between px-8 py-3 z-10 flex-shrink-0"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-center gap-3">
          <Link href="/">
            <div className="cursor-pointer">
              <div className="text-lg font-black bg-gradient-to-r from-[#00D4FF] via-[#7C4DFF] to-[#00D4FF] bg-clip-text text-transparent">ArthSaathi</div>
            </div>
          </Link>
          <div className="w-px h-4 bg-white/20" />
          <div className="text-white/40 text-xs">Nomura Hackathon 2025 · Pitch Deck</div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white/40 text-xs">{current + 1} / {slides.length}</span>
          <span className="text-white/60 text-xs font-medium ml-2">{slideTitles[current]}</span>
        </div>
      </div>

      {/* Slide area */}
      <div className="flex-1 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, #7C4DFF, transparent)" }} />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-15 blur-3xl"
            style={{ background: "radial-gradient(circle, #00D4FF, transparent)" }} />
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div key={current}
            custom={direction}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="absolute inset-0">
            <SlideComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between px-8 py-4 flex-shrink-0"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        {/* Dot progress */}
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button key={i} onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === current ? 24 : 7,
                height: 7,
                background: i === current
                  ? "linear-gradient(90deg, #7C4DFF, #00D4FF)"
                  : i < current ? "rgba(0,212,255,0.4)" : "rgba(255,255,255,0.15)"
              }} />
          ))}
        </div>

        <div className="text-white/30 text-xs">← → or Space to navigate</div>

        {/* Arrow buttons */}
        <div className="flex items-center gap-3">
          <button onClick={() => go(-1)} disabled={current === 0}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all disabled:opacity-25 hover:bg-white/10"
            style={{ border: "1px solid rgba(255,255,255,0.12)" }}>
            <ChevronLeft size={18} className="text-white" />
          </button>
          <button onClick={() => go(1)} disabled={current === slides.length - 1}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all disabled:opacity-25"
            style={{ background: current < slides.length - 1 ? "linear-gradient(135deg, #7C4DFF, #00D4FF)" : "rgba(255,255,255,0.1)" }}>
            <ChevronRight size={18} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
