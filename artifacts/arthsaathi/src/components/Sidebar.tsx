import { Link, useLocation } from "wouter";
import {
  LayoutDashboard, Bot, Mic, MessageSquare, Shield, Compass,
  PiggyBank, BookOpen, TrendingUp, Leaf, BarChart3, Network,
  Settings, ChevronRight, Presentation
} from "lucide-react";

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/agents", label: "AI Agents", icon: Bot },
  { path: "/voice", label: "Voice Assistant", icon: Mic },
  { path: "/chat", label: "Chat", icon: MessageSquare },
  { path: "/fraud", label: "RAKSHAK", icon: Shield },
  { path: "/schemes", label: "DISHA", icon: Compass },
  { path: "/savings", label: "NIDHI", icon: PiggyBank },
  { path: "/academy", label: "SAATHI", icon: BookOpen },
  { path: "/investment", label: "SETU", icon: TrendingUp },
  { path: "/farmer", label: "KRISHI", icon: Leaf },
  { path: "/impact", label: "Impact", icon: BarChart3 },
  { path: "/architecture", label: "Architecture", icon: Network },
  { path: "/pitch", label: "Pitch Deck", icon: Presentation },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 flex flex-col z-50"
      style={{ background: "rgba(6,11,61,0.95)", backdropFilter: "blur(20px)", borderRight: "1px solid rgba(255,255,255,0.08)" }}>
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <Link href="/">
          <div className="cursor-pointer">
            <div className="text-2xl font-bold bg-gradient-to-r from-[#00D4FF] via-[#7C4DFF] to-[#00D4FF] bg-clip-text text-transparent">
              ArthSaathi
            </div>
            <div className="text-xs text-white/50 font-medium tracking-widest mt-0.5">अर्थसाथी</div>
          </div>
        </Link>
      </div>

      {/* User Profile */}
      <div className="px-4 py-3 mx-3 my-3 rounded-xl" style={{ background: "rgba(124,77,255,0.1)", border: "1px solid rgba(124,77,255,0.2)" }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white"
            style={{ background: "linear-gradient(135deg, #7C4DFF, #00D4FF)" }}>M</div>
          <div>
            <div className="text-sm font-semibold text-white">Muskaan Singh</div>
            <div className="text-xs text-white/50">School Teacher · Mumbai</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        {navItems.map(({ path, label, icon: Icon }) => {
          const active = location === path || location.startsWith(path + "/");
          return (
            <Link key={path} href={path}>
              <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 group ${
                active
                  ? "bg-gradient-to-r from-[#7C4DFF]/20 to-[#00D4FF]/10 border border-[#7C4DFF]/30 text-white"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}>
                <Icon size={17} className={active ? "text-[#00D4FF]" : "text-white/40 group-hover:text-white/70"} />
                <span className="text-sm font-medium">{label}</span>
                {active && <ChevronRight size={14} className="ml-auto text-[#7C4DFF]" />}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/50 hover:text-white hover:bg-white/5 cursor-pointer transition-all">
          <Settings size={17} />
          <span className="text-sm font-medium">Settings</span>
          <div className="ml-auto text-xs px-2 py-0.5 rounded-full bg-[#7C4DFF]/20 text-[#7C4DFF] font-semibold">हिं</div>
        </div>
      </div>
    </aside>
  );
}
