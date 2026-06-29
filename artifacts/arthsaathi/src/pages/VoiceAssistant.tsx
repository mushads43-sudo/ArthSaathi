import { useState } from "react";
import { Mic, MicOff, Shield, AlertTriangle } from "lucide-react";

const languages = ["Hindi", "English", "Marathi", "Tamil", "Telugu", "Gujarati"];

const mockConversation = {
  user: "Mujhe 50,000 ka loan offer aaya hai WhatsApp pe",
  userTranslation: "I received a ₹50,000 loan offer on WhatsApp",
  rakshak: { risk: 92, flags: ["Unregistered sender", "Urgency pressure", "No RBI registration", "Requests advance fee"] },
  nidhi: "Based on your income of ₹32,000/month, an unverified ₹50,000 loan would create unsustainable debt.",
  disha: "PM SVANidhi offers ₹50,000 at 0% interest for eligible micro-entrepreneurs. You may qualify.",
  recommendation: "This is a high-probability scam. Do NOT click any links or share OTP. Apply for PM SVANidhi instead.",
};

function Waveform({ active }: { active: boolean }) {
  return (
    <div className="flex items-center justify-center gap-1 h-12">
      {[...Array(20)].map((_, i) => (
        <div key={i} className="w-1 rounded-full transition-all"
          style={{
            background: active ? "#00D4FF" : "rgba(255,255,255,0.2)",
            height: active ? `${Math.random() * 32 + 8}px` : "8px",
            animation: active ? `wave ${0.3 + i * 0.05}s ease-in-out infinite alternate` : "none",
            boxShadow: active ? "0 0 6px rgba(0,212,255,0.6)" : "none"
          }} />
      ))}
    </div>
  );
}

export default function VoiceAssistant() {
  const [listening, setListening] = useState(false);
  const [showResponse, setShowResponse] = useState(true);
  const [lang, setLang] = useState("Hindi");

  const toggleListen = () => {
    setListening(l => !l);
    if (!listening) {
      setTimeout(() => { setListening(false); setShowResponse(true); }, 3000);
    }
  };

  return (
    <div className="min-h-screen p-6 flex flex-col" style={{ color: "white", fontFamily: "Poppins, sans-serif" }}>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white">VAANI Voice Assistant</h1>
        <p className="text-white/50 text-sm mt-1">Speak naturally in your language</p>
      </div>

      {/* Language selector */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {languages.map(l => (
          <button key={l} onClick={() => setLang(l)}
            className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
            style={lang === l
              ? { background: "linear-gradient(135deg, #7C4DFF44, #00D4FF33)", border: "1.5px solid #00D4FF", color: "#00D4FF" }
              : { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.6)" }}>
            {l}
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1">
        {/* Left: Mic */}
        <div className="lg:w-80 flex flex-col items-center justify-center gap-6 p-8 rounded-3xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          {/* Mic Button */}
          <div className="relative">
            {listening && (
              <>
                <div className="absolute inset-0 rounded-full animate-ping"
                  style={{ background: "rgba(0,212,255,0.15)", transform: "scale(1.6)" }} />
                <div className="absolute inset-0 rounded-full animate-pulse"
                  style={{ background: "rgba(124,77,255,0.15)", transform: "scale(1.3)" }} />
              </>
            )}
            <button onClick={toggleListen}
              className="relative w-28 h-28 rounded-full flex items-center justify-center transition-all hover:scale-105"
              style={{
                background: listening
                  ? "linear-gradient(135deg, #FF5252, #FF8A80)"
                  : "linear-gradient(135deg, #7C4DFF, #00D4FF)",
                boxShadow: listening
                  ? "0 0 50px rgba(255,82,82,0.5)"
                  : "0 0 50px rgba(0,212,255,0.4)"
              }}>
              {listening ? <MicOff size={42} className="text-white" /> : <Mic size={42} className="text-white" />}
            </button>
          </div>

          <Waveform active={listening} />

          <div className="text-center">
            <div className={`text-base font-semibold ${listening ? "text-[#FF5252]" : "text-white/60"}`}>
              {listening ? "Listening..." : "Tap to Speak"}
            </div>
            <div className="text-xs text-white/40 mt-1">Speaking in {lang}</div>
          </div>

          {/* Sample prompts */}
          <div className="w-full space-y-2">
            <div className="text-xs text-white/40 mb-2 font-semibold uppercase tracking-wider">Try saying:</div>
            {[
              "Mujhe loan offer aaya hai",
              "PM Kisan ke liye apply karna hai",
              "Emergency fund kaise banao?",
            ].map(p => (
              <button key={p} onClick={() => setShowResponse(true)}
                className="w-full text-left px-3 py-2 rounded-xl text-xs text-white/60 hover:text-white/90 hover:bg-white/5 transition-all"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                "{p}"
              </button>
            ))}
          </div>
        </div>

        {/* Right: Response */}
        <div className="flex-1 space-y-4">
          {showResponse && (
            <>
              {/* User message */}
              <div className="flex justify-end">
                <div className="max-w-md p-4 rounded-2xl rounded-tr-sm"
                  style={{ background: "linear-gradient(135deg, rgba(124,77,255,0.3), rgba(0,212,255,0.2))", border: "1px solid rgba(0,212,255,0.3)" }}>
                  <div className="text-white font-medium text-sm">{mockConversation.user}</div>
                  <div className="text-white/50 text-xs mt-1 italic">{mockConversation.userTranslation}</div>
                </div>
              </div>

              {/* Agent responses */}
              <div className="p-5 rounded-2xl space-y-2"
                style={{ background: "rgba(255,82,82,0.06)", border: "1px solid rgba(255,82,82,0.2)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <Shield size={16} className="text-[#FF5252]" />
                  <span className="text-[#FF5252] font-bold text-sm">RAKSHAK Analysis</span>
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <div className="text-3xl font-black text-[#FF5252]">{mockConversation.rakshak.risk}%</div>
                    <div className="text-xs text-white/50">Scam Risk Score</div>
                  </div>
                  <div className="flex-1">
                    <div className="h-3 rounded-full bg-white/10">
                      <div className="h-3 rounded-full" style={{ width: `${mockConversation.rakshak.risk}%`, background: "linear-gradient(90deg, #FFC107, #FF5252)" }} />
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {mockConversation.rakshak.flags.map(f => (
                        <span key={f} className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] text-[#FF5252]"
                          style={{ background: "rgba(255,82,82,0.15)", border: "1px solid rgba(255,82,82,0.3)" }}>
                          <AlertTriangle size={9} /> {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl"
                style={{ background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.2)" }}>
                <div className="text-[#00D4FF] font-bold text-sm mb-1">NIDHI — Affordability Check</div>
                <p className="text-white/70 text-sm">{mockConversation.nidhi}</p>
              </div>

              <div className="p-4 rounded-2xl"
                style={{ background: "rgba(124,77,255,0.06)", border: "1px solid rgba(124,77,255,0.2)" }}>
                <div className="text-[#7C4DFF] font-bold text-sm mb-1">DISHA — Government Alternatives</div>
                <p className="text-white/70 text-sm">{mockConversation.disha}</p>
              </div>

              <div className="p-5 rounded-2xl"
                style={{ background: "rgba(0,230,118,0.06)", border: "2px solid rgba(0,230,118,0.3)" }}>
                <div className="text-[#00E676] font-bold text-sm mb-2">VAANI — Final Recommendation</div>
                <p className="text-white/80 text-sm leading-relaxed">{mockConversation.recommendation}</p>
              </div>
            </>
          )}

          {!showResponse && (
            <div className="flex-1 flex items-center justify-center h-64 text-white/30 text-sm">
              {listening ? "Processing your voice query..." : "Tap the microphone and speak to get started"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
