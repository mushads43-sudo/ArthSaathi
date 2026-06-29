import { useState } from "react";
import { BookOpen, Play, CheckCircle, Clock, X, Star } from "lucide-react";

const courses = [
  {
    id: 1, title: "Insurance Basics", category: "Protection", duration: "2 min", progress: 60,
    xp: 50, color: "#00D4FF", icon: "🛡️", difficulty: "Beginner",
    content: "Insurance is a contract where you pay a premium to get financial protection against losses. Types: Life, Health, Vehicle, Home.",
    points: ["Life insurance protects your family's income", "Health insurance covers medical costs", "Always compare premiums before buying", "Check the claim settlement ratio"],
  },
  {
    id: 2, title: "Avoiding Loan Frauds", category: "Safety", duration: "2 min", progress: 30,
    xp: 60, color: "#FF5252", icon: "🔒", difficulty: "Beginner",
    content: "Loan frauds target people desperate for quick money. Learn to identify and avoid them.",
    points: ["Never pay upfront fees for a loan", "Check RBI registered lender list", "No legitimate lender asks for OTP", "Report frauds to 1930 or cybercrime.gov.in"],
  },
  {
    id: 3, title: "UPI Safety Guide", category: "Digital", duration: "2 min", progress: 100,
    xp: 45, color: "#00E676", icon: "📱", difficulty: "Beginner",
    content: "UPI is safe when used correctly. Common mistakes lead to fraud.",
    points: ["Never share UPI PIN with anyone", "Verify recipient before sending money", "RECEIVE requests don't need PIN", "Enable daily transaction limits"],
  },
  {
    id: 4, title: "Investments 101", category: "Growth", duration: "2 min", progress: 0,
    xp: 70, color: "#7C4DFF", icon: "📈", difficulty: "Intermediate",
    content: "Start investing early to benefit from compounding. Even ₹500/month can grow significantly over time.",
    points: ["Start with FDs and RDs for safety", "Mutual funds offer diversification", "Index funds beat most active funds", "Invest consistently, not timing the market"],
  },
  {
    id: 5, title: "Government Benefits", category: "Schemes", duration: "2 min", progress: 0,
    xp: 55, color: "#FFC107", icon: "🏛️", difficulty: "Beginner",
    content: "Millions of Indians miss out on government schemes worth lakhs. Know your entitlements.",
    points: ["PM Kisan: ₹6,000/yr for farmers", "Ayushman Bharat: ₹5L health cover", "PMJDY: free bank account + insurance", "Check eligibility on myscheme.gov.in"],
  },
  {
    id: 6, title: "Understanding EMI", category: "Loans", duration: "2 min", progress: 0,
    xp: 50, color: "#E040FB", icon: "💳", difficulty: "Beginner",
    content: "EMI is Equated Monthly Instalment. Understanding it helps you make smarter loan decisions.",
    points: ["EMI = Principal + Interest / tenure", "Lower tenure = less total interest", "Prepayment reduces interest burden", "Keep EMI under 30% of income"],
  },
  {
    id: 7, title: "Tax Basics for Salaried", category: "Tax", duration: "2 min", progress: 0,
    xp: 65, color: "#00BCD4", icon: "📊", difficulty: "Intermediate",
    content: "Every salaried person should understand basic tax saving. You could save up to ₹46,800 in taxes.",
    points: ["80C: invest ₹1.5L in ELSS, PPF, NPS", "80D: health insurance premium deduction", "HRA exemption if you pay rent", "Standard deduction of ₹50,000"],
  },
  {
    id: 8, title: "Savings for Farmers", category: "Farming", duration: "2 min", progress: 0,
    xp: 55, color: "#8BC34A", icon: "🌾", difficulty: "Beginner",
    content: "Farmers face unique financial challenges due to seasonal income. Strategic savings can smooth cash flow.",
    points: ["Keep 3 months expenses as reserve", "Kisan Credit Card for crop financing", "Post office savings for rural areas", "PMFBY crop insurance for protection"],
  },
];

const continueList = courses.filter(c => c.progress > 0 && c.progress < 100);
const notStarted = courses.filter(c => c.progress === 0);
const completed = courses.filter(c => c.progress === 100);

function CourseCard({ course, onClick }: { course: typeof courses[0], onClick: () => void }) {
  return (
    <div className="rounded-2xl overflow-hidden cursor-pointer transition-all hover:scale-[1.03]"
      style={{ background: `${course.color}08`, border: `1px solid ${course.color}22` }}
      onClick={onClick}>
      <div className="p-4 flex items-center justify-between"
        style={{ background: `${course.color}15` }}>
        <div className="flex items-center gap-3">
          <span className="text-2xl">{course.icon}</span>
          <div>
            <div className="text-white font-semibold text-sm">{course.title}</div>
            <div className="text-white/50 text-xs mt-0.5">{course.category}</div>
          </div>
        </div>
        {course.progress === 100
          ? <CheckCircle size={20} className="text-[#00E676]" />
          : <Play size={18} style={{ color: course.color }} />}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between text-xs mb-2">
          <div className="flex items-center gap-1 text-white/50"><Clock size={11} /> {course.duration}</div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
            style={{ background: `${course.color}20`, color: course.color }}>{course.difficulty}</span>
        </div>
        {course.progress > 0 && (
          <div>
            <div className="h-1.5 rounded-full bg-white/10 mb-1">
              <div className="h-1.5 rounded-full" style={{ width: `${course.progress}%`, background: course.color }} />
            </div>
            <div className="text-xs text-white/40">{course.progress}% complete</div>
          </div>
        )}
        <div className="flex items-center gap-1 mt-2 text-xs" style={{ color: course.color }}>
          <Star size={11} fill={course.color} /> +{course.xp} XP
        </div>
      </div>
    </div>
  );
}

export default function Academy() {
  const [selected, setSelected] = useState<typeof courses[0] | null>(null);

  return (
    <div className="p-6 max-w-7xl" style={{ color: "white", fontFamily: "Poppins, sans-serif" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(0,188,212,0.2)", border: "1px solid rgba(0,188,212,0.4)" }}>
            <BookOpen size={20} className="text-[#00BCD4]" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">SAATHI Academy</h1>
            <p className="text-white/50 text-sm">Financial literacy in 2-minute lessons</p>
          </div>
        </div>
        <div className="p-4 rounded-2xl text-center"
          style={{ background: "rgba(255,193,7,0.1)", border: "1px solid rgba(255,193,7,0.3)" }}>
          <div className="text-2xl font-black text-[#FFC107]">340</div>
          <div className="text-xs text-white/50">XP Earned</div>
        </div>
      </div>

      {/* Continue Learning */}
      {continueList.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4">Continue Learning</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {continueList.map(c => <CourseCard key={c.id} course={c} onClick={() => setSelected(c)} />)}
          </div>
        </div>
      )}

      {/* All Courses */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">All Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {notStarted.map(c => <CourseCard key={c.id} course={c} onClick={() => setSelected(c)} />)}
        </div>
      </div>

      {/* Completed */}
      {completed.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Completed</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {completed.map(c => <CourseCard key={c.id} course={c} onClick={() => setSelected(c)} />)}
          </div>
        </div>
      )}

      {/* Lesson Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(12px)" }}
          onClick={() => setSelected(null)}>
          <div className="w-full max-w-md p-7 rounded-3xl" onClick={e => e.stopPropagation()}
            style={{ background: "#0d1545", border: `1px solid ${selected.color}33` }}>
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{selected.icon}</span>
                <div>
                  <div className="text-white font-bold text-lg">{selected.title}</div>
                  <div className="text-xs mt-0.5 flex items-center gap-1" style={{ color: selected.color }}>
                    <Clock size={11} /> {selected.duration} · +{selected.xp} XP
                  </div>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="text-white/40 hover:text-white"><X size={20} /></button>
            </div>
            <p className="text-white/75 text-sm leading-relaxed mb-5">{selected.content}</p>
            <div className="space-y-2.5 mb-6">
              {selected.points.map(p => (
                <div key={p} className="flex items-start gap-2.5 text-sm text-white/70">
                  <CheckCircle size={14} className="mt-0.5 flex-shrink-0" style={{ color: selected.color }} /> {p}
                </div>
              ))}
            </div>
            <button className="w-full py-3 rounded-xl font-semibold text-white"
              style={{ background: `linear-gradient(135deg, ${selected.color}, ${selected.color}88)` }}
              onClick={() => setSelected(null)}>
              {selected.progress === 100 ? "Review Complete" : "Mark Complete — Earn XP"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
