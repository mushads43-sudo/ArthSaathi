import { useState } from "react";
import { Search, CheckCircle, Calendar, FileText, X } from "lucide-react";

const categories = ["All", "Agriculture", "Health", "Business", "Housing", "Education"];

const schemes = [
  {
    name: "PM Kisan Samman Nidhi", ministry: "Agriculture", category: "Agriculture", color: "#FFC107",
    benefit: "₹6,000/year direct benefit transfer to farmers",
    eligibility: ["Small & Marginal Farmer", "Land ownership required", "Age 18+"],
    lastDate: "Ongoing", documents: ["Aadhaar", "Land Records", "Bank Account"],
    eligible: true,
  },
  {
    name: "PM Jan Dhan Yojana", ministry: "Finance", category: "All", color: "#00D4FF",
    benefit: "Zero-balance bank account + ₹30,000 accidental insurance",
    eligibility: ["Indian citizen", "No prior bank account", "Age 10+"],
    lastDate: "Ongoing", documents: ["Aadhaar / Voter ID", "Photograph"],
    eligible: true,
  },
  {
    name: "PM SVANidhi", ministry: "Housing & Urban", category: "Business", color: "#7C4DFF",
    benefit: "₹10K→₹20K→₹50K micro-enterprise loan at 0% interest",
    eligibility: ["Street vendor / Small trader", "Urban area resident"],
    lastDate: "March 31, 2026", documents: ["Aadhaar", "Vendor Certificate", "Bank Account"],
    eligible: true,
  },
  {
    name: "Ayushman Bharat PMJAY", ministry: "Health", category: "Health", color: "#00E676",
    benefit: "₹5 Lakh health insurance per family per year",
    eligibility: ["SECC listed families", "BPL card holders"],
    lastDate: "Ongoing", documents: ["Aadhaar", "Ration Card", "SECC data match"],
    eligible: false,
  },
  {
    name: "PM Awas Yojana", ministry: "Housing", category: "Housing", color: "#FF5252",
    benefit: "₹1.5L–₹2.67L subsidy for affordable housing",
    eligibility: ["EWS / LIG / MIG families", "No pucca house owned"],
    lastDate: "December 31, 2025", documents: ["Aadhaar", "Income Certificate", "Affidavit"],
    eligible: false,
  },
  {
    name: "PMEGP", ministry: "MSME", category: "Business", color: "#E040FB",
    benefit: "35% subsidy on project cost up to ₹25L (manufacturing)",
    eligibility: ["Age 18+", "8th pass minimum", "New enterprise only"],
    lastDate: "March 31, 2026", documents: ["Aadhaar", "Educational Cert.", "Project Report"],
    eligible: true,
  },
];

export default function SchemesCenter() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<typeof schemes[0] | null>(null);

  const filtered = schemes.filter(s => {
    const matchQ = s.name.toLowerCase().includes(query.toLowerCase()) || s.ministry.toLowerCase().includes(query.toLowerCase());
    const matchC = category === "All" || s.category === category || category === "All";
    return matchQ && matchC;
  });

  return (
    <div className="p-6 max-w-7xl" style={{ color: "white", fontFamily: "Poppins, sans-serif" }}>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(124,77,255,0.2)", border: "1px solid rgba(124,77,255,0.4)" }}>
            <span className="text-lg">🧭</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">DISHA — Government Schemes</h1>
            <p className="text-white/50 text-sm">500+ schemes · Automatic eligibility matching</p>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl"
          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
          <Search size={16} className="text-white/40" />
          <input value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search schemes by name, category, ministry..."
            className="flex-1 bg-transparent text-sm text-white/80 placeholder-white/30 outline-none" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
              style={category === c
                ? { background: "linear-gradient(135deg, #7C4DFF33, #00D4FF22)", border: "1.5px solid #7C4DFF", color: "white" }
                : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)" }}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Eligibility Banner */}
      <div className="mb-6 p-4 rounded-2xl flex items-center gap-4"
        style={{ background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.2)" }}>
        <CheckCircle size={20} className="text-[#00D4FF]" />
        <div>
          <div className="text-white text-sm font-semibold">You qualify for 4 schemes</div>
          <div className="text-white/50 text-xs">Based on your profile: School Teacher, Mumbai, ₹32,000/mo income</div>
        </div>
        <div className="ml-auto">
          <span className="px-3 py-1.5 rounded-full text-xs font-bold text-[#00D4FF]"
            style={{ background: "rgba(0,212,255,0.15)", border: "1px solid rgba(0,212,255,0.3)" }}>
            Potential ₹50,000+ benefits
          </span>
        </div>
      </div>

      {/* Scheme Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map(s => (
          <div key={s.name} className="p-5 rounded-2xl cursor-pointer transition-all hover:scale-[1.02]"
            style={{ background: `${s.color}06`, border: `1px solid ${s.color}22` }}
            onClick={() => setSelected(s)}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="text-white font-semibold text-sm leading-snug">{s.name}</div>
                <div className="text-xs mt-1" style={{ color: s.color }}>{s.ministry}</div>
              </div>
              {s.eligible && (
                <span className="text-[10px] px-2 py-1 rounded-full font-bold text-[#00E676] flex-shrink-0"
                  style={{ background: "rgba(0,230,118,0.15)", border: "1px solid rgba(0,230,118,0.3)" }}>
                  Eligible
                </span>
              )}
            </div>
            <p className="text-white/65 text-xs leading-relaxed mb-3">{s.benefit}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-xs text-white/40">
                <Calendar size={11} /> {s.lastDate}
              </div>
              <div className="flex items-center gap-1 text-xs text-white/40">
                <FileText size={11} /> {s.documents.length} docs needed
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Scheme Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(10px)" }}
          onClick={() => setSelected(null)}>
          <div className="w-full max-w-md p-7 rounded-3xl" onClick={e => e.stopPropagation()}
            style={{ background: "#0d1545", border: `1px solid ${selected.color}33` }}>
            <div className="flex items-start justify-between mb-5">
              <div>
                <div className="text-white font-bold text-lg">{selected.name}</div>
                <div className="text-sm mt-1" style={{ color: selected.color }}>{selected.ministry}</div>
              </div>
              <button onClick={() => setSelected(null)} className="text-white/40 hover:text-white"><X size={20} /></button>
            </div>
            <div className="p-4 rounded-xl mb-4" style={{ background: `${selected.color}10`, border: `1px solid ${selected.color}22` }}>
              <div className="text-xs text-white/50 mb-1">Benefit</div>
              <div className="text-white text-sm font-semibold">{selected.benefit}</div>
            </div>
            <div className="mb-4">
              <div className="text-xs text-white/50 mb-2">Eligibility</div>
              {selected.eligibility.map(e => (
                <div key={e} className="flex items-center gap-2 text-sm text-white/75 mb-1.5">
                  <CheckCircle size={13} style={{ color: selected.color }} /> {e}
                </div>
              ))}
            </div>
            <div className="mb-5">
              <div className="text-xs text-white/50 mb-2">Required Documents</div>
              <div className="flex flex-wrap gap-1.5">
                {selected.documents.map(d => (
                  <span key={d} className="px-2.5 py-1 rounded-full text-xs"
                    style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}>{d}</span>
                ))}
              </div>
            </div>
            <button className="w-full py-3 rounded-xl font-semibold text-white"
              style={{ background: `linear-gradient(135deg, ${selected.color}, ${selected.color}88)` }}>
              Apply Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
