import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Shield, Mic, TrendingUp, Users, AlertTriangle, CheckCircle, Star, ArrowRight, Play, Zap, Globe, Heart } from "lucide-react";

const agents = [
  { name: "VAANI", color: "#00D4FF", angle: 0, desc: "Voice & Translation" },
  { name: "RAKSHAK", color: "#FF5252", angle: 51, desc: "Fraud Protection" },
  { name: "NIDHI", color: "#00E676", angle: 102, desc: "Savings & Budget" },
  { name: "KRISHI", color: "#FFC107", angle: 153, desc: "Farmer Support" },
  { name: "DISHA", color: "#7C4DFF", angle: 204, desc: "Govt. Schemes" },
  { name: "SAATHI", color: "#00BCD4", angle: 255, desc: "Literacy Coach" },
  { name: "SETU", color: "#E040FB", angle: 306, desc: "Investment Guide" },
];

const features = [
  { icon: Mic, title: "Voice-First AI", desc: "Speak in your language. Our AI understands Hindi, Tamil, Marathi, and 9 more languages.", color: "#00D4FF" },
  { icon: Shield, title: "Fraud Protection", desc: "Real-time UPI fraud detection. Scam prevention for every Indian citizen.", color: "#FF5252" },
  { icon: Globe, title: "Government Schemes", desc: "Automatically match you to PM Kisan, PMJDY, Ayushman Bharat and 500+ schemes.", color: "#7C4DFF" },
  { icon: TrendingUp, title: "Smart Investing", desc: "Risk-profiled investment advice for FDs, Mutual Funds, and Index Funds.", color: "#00E676" },
  { icon: Heart, title: "Financial Literacy", desc: "2-minute micro-lessons on insurance, UPI safety, and financial planning.", color: "#FFC107" },
  { icon: Zap, title: "Multi-Agent AI", desc: "7 specialized AI agents collaborate to give you comprehensive financial guidance.", color: "#E040FB" },
];

const testimonials = [
  { name: "Muskaan S.", role: "School Teacher, Mumbai", text: "ArthSaathi helped me discover PM Kisan and Ayushman Bharat schemes I had no idea about. Saved ₹45,000 in benefits!", score: 5 },
  { name: "Raju P.", role: "Farmer, Nashik", text: "KRISHI agent tells me about crop subsidies in Hindi. Got ₹8,000 kisan credit card and seasonal loan guidance.", score: 5 },
  { name: "Priya D.", role: "Gig Worker, Bengaluru", text: "RAKSHAK caught a fake loan offer that would've cost me ₹5,000. This app is like having a financial guardian angel.", score: 5 },
];

const stats = [
  { value: "50,000+", label: "Users Supported" },
  { value: "12,000+", label: "Frauds Prevented" },
  { value: "25,000+", label: "Schemes Discovered" },
  { value: "₹5 Cr+", label: "Benefits Claimed" },
];

function AgentOrbit() {
  const [angle, setAngle] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setAngle(a => (a + 0.3) % 360), 50);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto" style={{ width: 340, height: 340 }}>
      {/* Orbit rings */}
      <div className="absolute inset-0 rounded-full border border-white/10" />
      <div className="absolute inset-8 rounded-full border border-white/5" />

      {/* Central orb */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-24 h-24 rounded-full flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, rgba(124,77,255,0.4), rgba(0,212,255,0.4))", border: "2px solid rgba(0,212,255,0.4)", boxShadow: "0 0 40px rgba(0,212,255,0.3), 0 0 80px rgba(124,77,255,0.2)" }}>
          <span className="text-4xl font-black text-white" style={{ textShadow: "0 0 20px #00D4FF" }}>₹</span>
        </div>
      </div>

      {/* Agent nodes */}
      {agents.map((agent) => {
        const rad = ((agent.angle + angle) * Math.PI) / 180;
        const r = 140;
        const x = 170 + r * Math.cos(rad);
        const y = 170 + r * Math.sin(rad);
        return (
          <div key={agent.name}
            className="absolute flex flex-col items-center gap-0.5 cursor-pointer"
            style={{ left: x - 28, top: y - 20, transition: "transform 0.1s" }}>
            <div className="w-14 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
              style={{ background: `${agent.color}22`, border: `1.5px solid ${agent.color}66`, boxShadow: `0 0 12px ${agent.color}44` }}>
              {agent.name}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Landing() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "#060B3D", color: "white", fontFamily: "Poppins, sans-serif" }}>
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{ background: scrolled ? "rgba(6,11,61,0.95)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none" }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <div className="text-xl font-bold bg-gradient-to-r from-[#00D4FF] via-[#7C4DFF] to-[#00D4FF] bg-clip-text text-transparent">ArthSaathi</div>
            <div className="text-[10px] text-white/40 tracking-widest">अर्थसाथी</div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/onboarding">
              <button className="px-5 py-2 rounded-full text-sm font-semibold text-white transition-all hover:scale-105"
                style={{ background: "linear-gradient(135deg, #7C4DFF, #00D4FF)", boxShadow: "0 0 20px rgba(124,77,255,0.4)" }}>
                Start Journey
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
        <div className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold text-[#00D4FF]"
          style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.3)" }}>
          <Zap size={12} /> India's First Adaptive Financial AI Platform
        </div>

        <h1 className="text-5xl md:text-7xl font-black mb-3 leading-tight"
          style={{ background: "linear-gradient(135deg, #00D4FF 0%, #7C4DFF 50%, #00D4FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          ArthSaathi
        </h1>
        <div className="text-2xl md:text-3xl font-semibold text-white/80 mb-2">अर्थसाथी</div>

        <div className="text-xl md:text-2xl font-light text-[#00D4FF] mb-3 tracking-wide">
          समझो | सुरक्षित रहो | समृद्ध बनो
        </div>

        <p className="text-white/60 text-lg mb-10 max-w-2xl">
          India's Adaptive Financial Empowerment Operating System — Multilingual, Voice-First, Multi-Agent AI Platform
        </p>

        <AgentOrbit />

        <div className="flex items-center gap-4 mt-10">
          <Link href="/onboarding">
            <button className="flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-semibold text-white transition-all hover:scale-105 hover:shadow-2xl"
              style={{ background: "linear-gradient(135deg, #7C4DFF, #00D4FF)", boxShadow: "0 0 30px rgba(124,77,255,0.5)" }}>
              Start Journey <ArrowRight size={18} />
            </button>
          </Link>
          <Link href="/dashboard">
            <button className="flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-semibold text-white/80 transition-all hover:text-white hover:bg-white/10"
              style={{ border: "1px solid rgba(255,255,255,0.2)" }}>
              <Play size={16} /> View Demo
            </button>
          </Link>
        </div>
      </section>

      {/* Problem */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-[#FF5252] font-semibold text-sm mb-3 uppercase tracking-widest">The Problem</div>
            <h2 className="text-4xl font-bold text-white mb-4">Financial Exclusion in India</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">76% of Indians lack access to quality financial guidance. Language barriers, literacy gaps, and scam vulnerability leave millions behind.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "40Cr+", label: "Unbanked Citizens", color: "#FF5252" },
              { value: "₹1.2L Cr", label: "Lost to Fraud Annually", color: "#FFC107" },
              { value: "85%", label: "Miss Govt. Benefits", color: "#7C4DFF" },
              { value: "22", label: "Official Languages", color: "#00D4FF" },
            ].map(stat => (
              <div key={stat.label} className="text-center p-6 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="text-3xl font-black mb-2" style={{ color: stat.color }}>{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-[#00D4FF] font-semibold text-sm mb-3 uppercase tracking-widest">Capabilities</div>
            <h2 className="text-4xl font-bold text-white mb-4">Everything You Need</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map(f => (
              <div key={f.title} className="p-6 rounded-2xl transition-all hover:scale-105 cursor-default"
                style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${f.color}22`, backdropFilter: "blur(10px)" }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${f.color}22`, border: `1px solid ${f.color}44` }}>
                  <f.icon size={22} style={{ color: f.color }} />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Agents */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-[#7C4DFF] font-semibold text-sm mb-3 uppercase tracking-widest">AI Agents</div>
            <h2 className="text-4xl font-bold text-white mb-4">7 Specialized AI Agents</h2>
            <p className="text-white/60 max-w-xl mx-auto">Each agent is a specialist. Together, they form India's most powerful financial AI platform.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {agents.map(a => (
              <div key={a.name} className="p-5 rounded-2xl text-center transition-all hover:scale-105"
                style={{ background: `${a.color}0d`, border: `1px solid ${a.color}33` }}>
                <div className="text-xl font-black mb-1" style={{ color: a.color }}>{a.name}</div>
                <div className="text-white/60 text-xs">{a.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-[#00E676] font-semibold text-sm mb-3 uppercase tracking-widest">How It Works</div>
            <h2 className="text-4xl font-bold text-white mb-4">Three Steps to Financial Clarity</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Tell Us About You", desc: "Complete a 2-minute onboarding in your language. Select occupation, income type, and goals.", color: "#00D4FF" },
              { num: "02", title: "AI Agents Analyze", desc: "7 specialized agents instantly analyze your profile, risks, and opportunities.", color: "#7C4DFF" },
              { num: "03", title: "Get Personalized Guidance", desc: "Receive tailored recommendations, scheme eligibility, and fraud protection.", color: "#00E676" },
            ].map(step => (
              <div key={step.num} className="text-center">
                <div className="text-6xl font-black mb-4" style={{ color: `${step.color}33` }}>{step.num}</div>
                <div className="w-12 h-1 mx-auto mb-4 rounded-full" style={{ background: step.color }} />
                <h3 className="text-white font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Real Impact, Real People</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(s => (
              <div key={s.label} className="text-center p-8 rounded-2xl"
                style={{ background: "linear-gradient(135deg, rgba(124,77,255,0.1), rgba(0,212,255,0.1))", border: "1px solid rgba(0,212,255,0.2)" }}>
                <div className="text-4xl font-black text-white mb-2"
                  style={{ background: "linear-gradient(135deg, #00D4FF, #7C4DFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  {s.value}
                </div>
                <div className="text-white/60 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Trusted by Real Indians</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="p-6 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="flex mb-3">
                  {[...Array(t.score)].map((_, i) => <Star key={i} size={14} className="text-[#FFC107] fill-[#FFC107]" />)}
                </div>
                <p className="text-white/80 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-white/50 text-xs">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto p-12 rounded-3xl"
          style={{ background: "linear-gradient(135deg, rgba(124,77,255,0.2), rgba(0,212,255,0.2))", border: "1px solid rgba(0,212,255,0.3)" }}>
          <h2 className="text-4xl font-black text-white mb-4">Your Financial Journey Starts Here</h2>
          <p className="text-white/60 text-lg mb-8">Join 50,000+ Indians who trust ArthSaathi for financial empowerment.</p>
          <Link href="/onboarding">
            <button className="flex items-center gap-2 mx-auto px-10 py-4 rounded-full text-lg font-bold text-white transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #7C4DFF, #00D4FF)", boxShadow: "0 0 40px rgba(124,77,255,0.5)" }}>
              Start Your Journey <ArrowRight size={20} />
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10 text-center">
        <div className="text-2xl font-black mb-2"
          style={{ background: "linear-gradient(135deg, #00D4FF, #7C4DFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          ArthSaathi · अर्थसाथी
        </div>
        <div className="text-white/40 text-sm mb-4">समझो | सुरक्षित रहो | समृद्ध बनो</div>
        <div className="text-white/30 text-xs">© 2025 ArthSaathi. Built for Nomura Hackathon. Educational purposes only. Not SEBI registered investment advice.</div>
      </footer>
    </div>
  );
}
