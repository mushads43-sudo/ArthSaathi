import { useState } from "react";
import { Link, useLocation } from "wouter";
import { CheckCircle, Mic, ArrowRight, ArrowLeft } from "lucide-react";

const languages = ["Hindi", "English", "Marathi", "Gujarati", "Tamil", "Telugu", "Kannada", "Malayalam", "Punjabi", "Bengali", "Odia", "Urdu"];
const occupations = [
  { label: "Teacher", icon: "🎓" }, { label: "Farmer", icon: "🌾" }, { label: "Gig Worker", icon: "🚴" },
  { label: "Student", icon: "📚" }, { label: "Business Owner", icon: "💼" }, { label: "Homemaker", icon: "🏠" }, { label: "Other", icon: "👤" }
];
const incomeTypes = [
  { label: "Fixed", desc: "Salary / Regular income" }, { label: "Variable", desc: "Commission / Freelance" }, { label: "Seasonal", desc: "Farming / Festivals" }
];
const goals = [
  { label: "Emergency Fund", icon: "🛡️" }, { label: "Buy House", icon: "🏠" }, { label: "Education", icon: "🎓" },
  { label: "Retirement", icon: "🌅" }, { label: "Debt Reduction", icon: "📉" }, { label: "Investments", icon: "📈" }
];
const accessibility = ["Voice Navigation", "Large Text", "High Contrast", "Screen Reader"];

const STEPS = ["Language", "Voice", "Occupation", "Income", "Goals", "Accessibility", "Profile"];

export default function OnboardingWizard() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState(0);
  const [lang, setLang] = useState("Hindi");
  const [occupation, setOccupation] = useState("Teacher");
  const [income, setIncome] = useState("Fixed");
  const [selectedGoals, setSelectedGoals] = useState<string[]>(["Emergency Fund"]);
  const [accessibilityOpts, setAccessibilityOpts] = useState<string[]>([]);
  const [generating, setGenerating] = useState(false);
  const [done, setDone] = useState(false);

  const progress = ((step) / (STEPS.length - 1)) * 100;

  const next = () => {
    if (step === STEPS.length - 2) {
      setGenerating(true);
      setTimeout(() => { setGenerating(false); setDone(true); setStep(s => s + 1); }, 2500);
    } else {
      setStep(s => s + 1);
    }
  };

  const toggleGoal = (g: string) => {
    setSelectedGoals(prev => prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g]);
  };
  const toggleAcc = (a: string) => {
    setAccessibilityOpts(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
      style={{ background: "#060B3D", fontFamily: "Poppins, sans-serif" }}>
      {/* Logo */}
      <div className="mb-8 text-center">
        <div className="text-2xl font-black bg-gradient-to-r from-[#00D4FF] via-[#7C4DFF] to-[#00D4FF] bg-clip-text text-transparent">ArthSaathi</div>
        <div className="text-xs text-white/40 tracking-widest">अर्थसाथी</div>
      </div>

      {/* Progress */}
      {step < STEPS.length - 1 && (
        <div className="w-full max-w-md mb-8">
          <div className="flex justify-between text-xs text-white/40 mb-2">
            <span>Step {step + 1} of {STEPS.length - 1}</span>
            <span>{STEPS[step]}</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/10">
            <div className="h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${progress}%`, background: "linear-gradient(90deg, #7C4DFF, #00D4FF)" }} />
          </div>
        </div>
      )}

      {/* Card */}
      <div className="w-full max-w-md rounded-3xl p-8"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(20px)" }}>

        {/* Step 0: Language */}
        {step === 0 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Choose Your Language</h2>
            <p className="text-white/50 text-sm mb-6">अपनी भाषा चुनें</p>
            <div className="grid grid-cols-3 gap-2 mb-6">
              {languages.map(l => (
                <button key={l} onClick={() => setLang(l)}
                  className="py-2.5 px-2 rounded-xl text-sm font-medium transition-all"
                  style={lang === l
                    ? { background: "linear-gradient(135deg, #7C4DFF44, #00D4FF33)", border: "1.5px solid #00D4FF", color: "#00D4FF" }
                    : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}>
                  {l}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Voice */}
        {step === 1 && (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-2">Enable Voice</h2>
            <p className="text-white/50 text-sm mb-8">Speak naturally to ArthSaathi in {lang}</p>
            <div className="relative mx-auto w-28 h-28 mb-8">
              <div className="absolute inset-0 rounded-full animate-ping opacity-20"
                style={{ background: "#00D4FF" }} />
              <div className="absolute inset-2 rounded-full animate-pulse opacity-30"
                style={{ background: "#7C4DFF" }} />
              <div className="relative w-full h-full rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #7C4DFF, #00D4FF)", boxShadow: "0 0 40px rgba(0,212,255,0.4)" }}>
                <Mic size={36} className="text-white" />
              </div>
            </div>
            <p className="text-white/50 text-sm">Your microphone will be used for voice queries and translations.</p>
          </div>
        )}

        {/* Step 2: Occupation */}
        {step === 2 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Your Occupation</h2>
            <p className="text-white/50 text-sm mb-6">This helps us personalize your experience</p>
            <div className="grid grid-cols-2 gap-3 mb-2">
              {occupations.map(o => (
                <button key={o.label} onClick={() => setOccupation(o.label)}
                  className="flex items-center gap-3 p-4 rounded-xl text-left transition-all"
                  style={occupation === o.label
                    ? { background: "rgba(124,77,255,0.2)", border: "1.5px solid #7C4DFF", color: "white" }
                    : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}>
                  <span className="text-xl">{o.icon}</span>
                  <span className="text-sm font-medium">{o.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Income */}
        {step === 3 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Income Type</h2>
            <p className="text-white/50 text-sm mb-6">Helps us create the right savings plan</p>
            <div className="space-y-3">
              {incomeTypes.map(it => (
                <button key={it.label} onClick={() => setIncome(it.label)}
                  className="w-full flex items-center justify-between p-4 rounded-xl text-left transition-all"
                  style={income === it.label
                    ? { background: "rgba(0,212,255,0.15)", border: "1.5px solid #00D4FF", color: "white" }
                    : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}>
                  <div>
                    <div className="font-semibold">{it.label}</div>
                    <div className="text-xs text-white/40 mt-0.5">{it.desc}</div>
                  </div>
                  {income === it.label && <CheckCircle size={18} className="text-[#00D4FF]" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Goals */}
        {step === 4 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Financial Goals</h2>
            <p className="text-white/50 text-sm mb-6">Select all that apply</p>
            <div className="grid grid-cols-2 gap-3">
              {goals.map(g => (
                <button key={g.label} onClick={() => toggleGoal(g.label)}
                  className="flex items-center gap-2 p-3 rounded-xl text-sm transition-all"
                  style={selectedGoals.includes(g.label)
                    ? { background: "rgba(124,77,255,0.2)", border: "1.5px solid #7C4DFF", color: "white" }
                    : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)" }}>
                  <span>{g.icon}</span><span className="font-medium">{g.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: Accessibility */}
        {step === 5 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Accessibility</h2>
            <p className="text-white/50 text-sm mb-6">Make ArthSaathi work best for you</p>
            <div className="space-y-3">
              {accessibility.map(a => (
                <div key={a} className="flex items-center justify-between p-4 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <span className="text-white/80 text-sm">{a}</span>
                  <button onClick={() => toggleAcc(a)}
                    className="relative w-12 h-6 rounded-full transition-all"
                    style={{ background: accessibilityOpts.includes(a) ? "linear-gradient(135deg, #7C4DFF, #00D4FF)" : "rgba(255,255,255,0.1)" }}>
                    <div className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all"
                      style={{ left: accessibilityOpts.includes(a) ? "calc(100% - 20px)" : "4px" }} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 6: Profile Generated */}
        {step === 6 && (
          <div className="text-center">
            {generating ? (
              <>
                <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #7C4DFF, #00D4FF)", animation: "spin 2s linear infinite" }}>
                  <span className="text-3xl font-black text-white">₹</span>
                </div>
                <h2 className="text-xl font-bold text-white mb-2">Generating Your Profile...</h2>
                <p className="text-white/50 text-sm">AI agents are analyzing your preferences</p>
              </>
            ) : (
              <>
                <CheckCircle size={56} className="text-[#00E676] mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-4">Welcome, Muskaan!</h2>
                <div className="rounded-2xl p-5 mb-6 text-left space-y-3"
                  style={{ background: "rgba(0,230,118,0.08)", border: "1px solid rgba(0,230,118,0.2)" }}>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/50">Language</span>
                    <span className="text-white font-medium">{lang}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/50">Occupation</span>
                    <span className="text-white font-medium">{occupation}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/50">Income</span>
                    <span className="text-white font-medium">{income}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/50">Goals</span>
                    <span className="text-white font-medium">{selectedGoals.slice(0, 2).join(", ")}</span>
                  </div>
                </div>
                <Link href="/dashboard">
                  <button className="w-full py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2"
                    style={{ background: "linear-gradient(135deg, #7C4DFF, #00D4FF)", boxShadow: "0 0 20px rgba(124,77,255,0.4)" }}>
                    Enter Dashboard <ArrowRight size={18} />
                  </button>
                </Link>
              </>
            )}
          </div>
        )}

        {/* Navigation */}
        {step < STEPS.length - 1 && !generating && (
          <div className="flex items-center justify-between mt-8">
            {step > 0 ? (
              <button onClick={() => setStep(s => s - 1)}
                className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors">
                <ArrowLeft size={16} /> Back
              </button>
            ) : <div />}
            <button onClick={next}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-white text-sm"
              style={{ background: "linear-gradient(135deg, #7C4DFF, #00D4FF)" }}>
              {step === STEPS.length - 2 ? "Generate Profile" : "Continue"} <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
